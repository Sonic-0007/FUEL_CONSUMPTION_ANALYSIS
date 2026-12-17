"""
Flask Backend API for Fuel Consumption Prediction
"""
import os
import sys
import re
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables from .env file
load_dotenv()

# Add parent directory to path to import modules
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.path.join(BASE_DIR, "model")
sys.path.insert(0, BASE_DIR)
sys.path.insert(0, os.path.join(BASE_DIR, "backend"))

from model.predictor import FuelConsumptionPredictor
from config import Config
from database.connection import init_db, get_db
from pymongo.errors import ConnectionFailure
from auth.user_service import UserService
from auth.session_manager import SessionManager
from auth.prediction_service import PredictionService

# Initialize Flask app
app = Flask(__name__)
app.config.from_object(Config)

# Configure CORS with credentials support for local development
CORS(app, supports_credentials=True, origins=[
    r"http://localhost:\d+",
    r"http://127\.0\.0\.1:\d+",
    'http://localhost:5173',
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:3002'
])

# Initialize MongoDB (will try to connect when first used)
try:
    init_db()
except Exception as e:
    print(f"[WARNING] MongoDB initialization warning: {e}")
    print("   Authentication features may not work until MongoDB is running")

# Initialize the predictor
try:
    predictor = FuelConsumptionPredictor(model_dir=MODEL_DIR)
    print("[OK] Fuel Consumption Predictor initialized successfully")
except Exception as e:
    print(f"[ERROR] Error initializing predictor: {e}")
    raise

# Initialize Gemini AI
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY', '')
if GEMINI_API_KEY:
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        gemini_model = genai.GenerativeModel('gemini-2.5-flash')
        print("[OK] Gemini AI initialized successfully")
    except Exception as e:
        gemini_model = None
        print(f"[ERROR] Error initializing Gemini AI: {e}")
else:
    gemini_model = None
    print("[WARNING] GEMINI_API_KEY not found. Chatbot feature will be disabled.")


# Helper function to check authentication
def require_auth(f):
    """Decorator to require authentication"""
    def decorated_function(*args, **kwargs):
        session_id = request.cookies.get('session_id')
        if not session_id:
            return jsonify({"error": "Authentication required", "success": False}), 401
        
        session_data = SessionManager.get_session(session_id)
        if not session_data:
            return jsonify({"error": "Invalid or expired session", "success": False}), 401
        
        # Add user_id to request context
        request.user_id = session_data['user_id']
        return f(*args, **kwargs)
    decorated_function.__name__ = f.__name__
    return decorated_function


# ============================================================================
# Authentication Routes
# ============================================================================

@app.route('/api/auth/signup', methods=['POST'])
def signup():
    """User registration endpoint"""
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data.get('name') or not data.get('email') or not data.get('password'):
            return jsonify({
                "error": "Name, email, and password are required",
                "success": False
            }), 400
        
        # Create user
        user = UserService.create_user(
            name=data['name'],
            email=data['email'],
            password=data['password']
        )
        
        # Create session
        session_id = SessionManager.create_session(user['id'])
        
        response = jsonify({
            "success": True,
            "message": "User created successfully",
            "user": user
        })
        
        # Set session cookie
        response.set_cookie(
            'session_id',
            session_id,
            max_age=86400,  # 24 hours
            httponly=True,
            samesite='Lax',
            secure=False  # Set to True in production with HTTPS
        )
        
        return response, 201
        
    except ConnectionFailure as e:
        return jsonify({
            "error": "Database connection error. Please try again later or contact support.",
            "success": False
        }), 503
    except ValueError as e:
        error_msg = str(e)
        # User-friendly error messages
        if 'already exists' in error_msg.lower():
            return jsonify({
                "error": "An account with this email already exists. Please use a different email or try logging in.",
                "success": False
            }), 400
        return jsonify({
            "error": error_msg,
            "success": False
        }), 400
    except ConnectionFailure as e:
        return jsonify({
            "error": "Database connection error. Please try again later or contact support.",
            "success": False
        }), 503
    except Exception as e:
        error_msg = str(e)
        # Hide technical details from users
        if 'duplicate key' in error_msg.lower():
            return jsonify({
                "error": "An account with this email already exists. Please use a different email.",
                "success": False
            }), 400
        return jsonify({
            "error": "Unable to create account. Please check your information and try again.",
            "success": False
        }), 500


@app.route('/api/auth/login', methods=['POST'])
def login():
    """User login endpoint"""
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data.get('email') or not data.get('password'):
            return jsonify({
                "error": "Email and password are required",
                "success": False
            }), 400
        
        # Authenticate user
        user = UserService.authenticate_user(
            email=data['email'],
            password=data['password']
        )
        
        # Create session
        session_id = SessionManager.create_session(user['id'])
        
        response = jsonify({
            "success": True,
            "message": "Login successful",
            "user": user
        })
        
        # Set session cookie
        response.set_cookie(
            'session_id',
            session_id,
            max_age=86400,  # 24 hours
            httponly=True,
            samesite='Lax',
            secure=False  # Set to True in production with HTTPS
        )
        
        return response, 200
        
    except ConnectionFailure as e:
        return jsonify({
            "error": "Database connection error. Please try again later.",
            "success": False
        }), 503
    except ValueError as e:
        error_msg = str(e)
        # User-friendly error messages
        if 'invalid' in error_msg.lower() or 'password' in error_msg.lower():
            return jsonify({
                "error": "Invalid email or password. Please check your credentials and try again.",
                "success": False
            }), 401
        return jsonify({
            "error": error_msg,
            "success": False
        }), 401
    except ConnectionFailure as e:
        return jsonify({
            "error": "Database connection error. Please try again later.",
            "success": False
        }), 503
    except Exception as e:
        error_msg = str(e)
        # Hide technical details
        if 'RFC 3986' in error_msg or 'quote_plus' in error_msg:
            return jsonify({
                "error": "Login failed. Please try again or contact support if the problem persists.",
                "success": False
            }), 500
        return jsonify({
            "error": "Login failed. Please try again later.",
            "success": False
        }), 500


@app.route('/api/auth/logout', methods=['POST'])
def logout():
    """User logout endpoint"""
    try:
        session_id = request.cookies.get('session_id')
        
        if session_id:
            SessionManager.delete_session(session_id)
        
        response = jsonify({
            "success": True,
            "message": "Logout successful"
        })
        
        # Clear session cookie
        response.set_cookie('session_id', '', expires=0)
        
        return response, 200
        
    except Exception as e:
        return jsonify({
            "error": "Logout failed. Please try again.",
            "success": False
        }), 500


@app.route('/api/auth/me', methods=['GET'])
def get_current_user():
    """Get current authenticated user"""
    try:
        session_id = request.cookies.get('session_id')
        
        if not session_id:
            return jsonify({
                "error": "Not authenticated",
                "success": False
            }), 401
        
        session_data = SessionManager.get_session(session_id)
        if not session_data:
            return jsonify({
                "error": "Invalid or expired session",
                "success": False
            }), 401
        
        user = UserService.get_user_by_id(session_data['user_id'])
        if not user:
            return jsonify({
                "error": "User not found",
                "success": False
            }), 404
        
        return jsonify({
            "success": True,
            "user": user
        }), 200
        
    except ConnectionFailure as e:
        return jsonify({
            "error": "Database connection error. Please try again later.",
            "success": False
        }), 503
    except Exception as e:
        return jsonify({
            "error": "Unable to retrieve user information. Please try again.",
            "success": False
        }), 500


@app.route('/api/auth/update', methods=['PUT'])
def update_profile():
    """Update user profile"""
    try:
        session_id = request.cookies.get('session_id')
        
        if not session_id:
            return jsonify({
                "error": "Not authenticated",
                "success": False
            }), 401
        
        session_data = SessionManager.get_session(session_id)
        if not session_data:
            return jsonify({
                "error": "Invalid or expired session",
                "success": False
            }), 401
        
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        
        if not name and not email:
            return jsonify({
                "error": "Name or email is required",
                "success": False
            }), 400
        
        # Update user
        updated_user = UserService.update_user(
            user_id=session_data['user_id'],
            name=name,
            email=email
        )
        
        return jsonify({
            "success": True,
            "message": "Profile updated successfully",
            "user": updated_user
        }), 200
        
    except ValueError as e:
        return jsonify({
            "error": str(e),
            "success": False
        }), 400
    except ConnectionFailure as e:
        return jsonify({
            "error": "Database connection error. Please try again later.",
            "success": False
        }), 503
    except Exception as e:
        return jsonify({
            "error": "Unable to update profile. Please try again.",
            "success": False
        }), 500


@app.route('/api/predictions/history', methods=['GET'])
def get_prediction_history():
    """Get prediction history for current user"""
    try:
        session_id = request.cookies.get('session_id')
        
        if not session_id:
            return jsonify({
                "error": "Not authenticated",
                "success": False
            }), 401
        
        session_data = SessionManager.get_session(session_id)
        if not session_data:
            return jsonify({
                "error": "Invalid or expired session",
                "success": False
            }), 401
        
        # Get limit from query params
        limit = request.args.get('limit', 50, type=int)
        
        predictions = PredictionService.get_user_predictions(
            user_id=session_data['user_id'],
            limit=limit
        )
        
        return jsonify({
            "success": True,
            "predictions": predictions,
            "count": len(predictions)
        }), 200
        
    except ConnectionFailure as e:
        return jsonify({
            "error": "Database connection error. Please try again later.",
            "success": False
        }), 503
    except Exception as e:
        return jsonify({
            "error": "Unable to retrieve prediction history. Please try again.",
            "success": False
        }), 500


# ============================================================================
# Prediction Routes
# ============================================================================

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    model_info = predictor.get_model_info()
    return jsonify({
        "status": "healthy",
        "message": "API is running",
        "model_loaded": model_info["model_loaded"],
        "scaler_loaded": model_info["scaler_loaded"]
    }), 200


@app.route('/api/predict', methods=['POST'])
def predict():
    """Predict fuel consumption endpoint"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['vehicle_class', 'engine_size', 'cylinders', 'transmission', 'co2_rating', 'fuel_type']
        for field in required_fields:
            if field not in data:
                return jsonify({"error": f"Missing required field: {field}"}), 400
        
        # Extract vehicle age and mileage (default 0 if not provided)
        vehicle_age = float(data.get('vehicle_age', 0))
        mileage = float(data.get('mileage', 0))
        
        # Predict using the model
        fuel_consumption = predictor.predict(
            vehicle_class=data['vehicle_class'],
            engine_size=data['engine_size'],
            cylinders=data['cylinders'],
            transmission=data['transmission'],
            co2_rating=data['co2_rating'],
            fuel_type=data['fuel_type'],
            vehicle_age=vehicle_age,
            mileage=mileage
        )
        
        # Calculate additional metrics
        mpg = round(235.214583 / fuel_consumption, 2) if fuel_consumption > 0 else 0
        
        # Determine efficiency rating
        if fuel_consumption < 7:
            rating = "Excellent"
            rating_color = "green"
        elif fuel_consumption < 10:
            rating = "Good"
            rating_color = "blue"
        elif fuel_consumption < 13:
            rating = "Average"
            rating_color = "yellow"
        else:
            rating = "Poor"
            rating_color = "red"
        
        # Estimate CO2 emissions
        co2_emissions = round(fuel_consumption * 2.31, 2)
        
        prediction_result = {
            "fuel_consumption_l100km": fuel_consumption,
            "fuel_consumption_mpg": mpg,
            "efficiency_rating": rating,
            "efficiency_rating_color": rating_color,
            "estimated_co2_emissions_kg_per_100km": co2_emissions
        }
        
        # Save prediction to history if user is logged in
        session_id = request.cookies.get('session_id')
        if session_id:
            try:
                session_data = SessionManager.get_session(session_id)
                if session_data:
                    saved_prediction = PredictionService.save_prediction(
                        user_id=session_data['user_id'],
                        input_data=data,
                        prediction_result=prediction_result
                    )
                    print(f"[OK] Prediction saved to history for user {session_data['user_id']}")
                else:
                    print(f"[WARNING] Session not found for session_id: {session_id}")
            except Exception as e:
                # Don't fail the prediction if history save fails
                import traceback
                print(f"[ERROR] Warning: Could not save prediction to history: {e}")
                print(traceback.format_exc())
        else:
            print("[INFO] No session_id cookie found - prediction not saved to history (user not logged in)")
        
        response = {
            "success": True,
            "prediction": prediction_result
        }
        
        return jsonify(response), 200
        
    except Exception as e:
        error_msg = str(e)
        # User-friendly error messages for prediction
        if 'required field' in error_msg.lower() or 'missing' in error_msg.lower():
            return jsonify({
                "error": "Please fill in all required fields.",
                "success": False
            }), 400
        return jsonify({
            "error": "Unable to process prediction. Please check your input and try again.",
            "success": False
        }), 500


@app.route('/api/options', methods=['GET'])
def get_options():
    """Get available options for form dropdowns"""
    options = {
        "vehicle_classes": [
            'Two-seater', 'Minicompact', 'Compact', 'Subcompact', 'Mid-size', 
            'Full-size', 'SUV: Small', 'SUV: Standard', 'Minivan', 
            'Station wagon: Small', 'Station wagon: Mid-size', 'Pickup truck: Small', 
            'Special purpose vehicle', 'Pickup truck: Standard'
        ],
        "transmissions": ['AV', 'AM', 'M', 'AS', 'A'],
        "fuel_types": [
            {"value": "D", "label": "D - Diesel"},
            {"value": "E", "label": "E - Ethanol"},
            {"value": "X", "label": "X - Regular Gasoline"},
            {"value": "Z", "label": "Z - Premium Gasoline"}
        ],
        "engine_size_range": {"min": 1.0, "max": 8.0, "step": 0.1},
        "cylinders_range": {"min": 1, "max": 16},
        "co2_rating_range": {"min": 1, "max": 10}
    }
    return jsonify(options), 200


@app.route('/api/chat', methods=['POST'])
def chat():
    """Chatbot endpoint using Gemini AI"""
    if not gemini_model:
        return jsonify({
            "error": "Gemini API key not configured. Please set GEMINI_API_KEY in .env file.",
            "success": False
        }), 503
    
    try:
        data = request.get_json()
        user_message = data.get('message', '').strip()
        
        if not user_message:
            return jsonify({"error": "Message is required", "success": False}), 400
        
        system_prompt = """You are an expert automotive assistant specializing in fuel consumption, vehicle efficiency, and automotive technology. Your role is to provide accurate, helpful, and detailed information about:

1. **Fuel Consumption & Efficiency:**
   - Fuel economy metrics (L/100km, MPG)
   - Factors affecting fuel consumption (engine size, vehicle weight, driving habits, transmission type)
   - How to improve fuel efficiency
   - Comparison between different vehicle types and their fuel consumption
   - CO2 emissions and environmental impact

2. **Vehicle Information:**
   - Vehicle classes (Two-seater, Compact, SUV, Pickup truck, etc.)
   - Engine specifications (size, cylinders, power)
   - Transmission types (Automatic, Manual, CVT, etc.)
   - Fuel types (Gasoline, Diesel, Ethanol, Hybrid, Electric)
   - Vehicle maintenance and its impact on fuel efficiency

3. **Automotive Technology:**
   - Modern fuel-saving technologies
   - Hybrid and electric vehicles
   - Turbocharging and supercharging effects on fuel consumption
   - Aerodynamics and fuel efficiency

**CRITICAL RESPONSE RULES:**
- DO NOT include any greeting messages like "Hello", "Hi there", "I can help you", etc. Start directly with the answer.
- DO NOT include any closing/farewell messages like "By implementing these strategies", "I hope this helps", "Feel free to ask", etc. End directly with the information.
- Provide accurate, fact-based information
- Use specific numbers and metrics when relevant
- Explain technical concepts in an accessible way
- If asked about specific vehicle predictions, direct users to use the fuel consumption prediction tool
- Be concise but thorough
- If you don't know something, admit it rather than guessing
- Always prioritize safety and environmental considerations

**Response Style:**
- Professional and direct (no greetings or farewells)
- Use numbered lists (1., 2., 3.) for main points
- Use bullet points (-) for sub-points
- Use markdown formatting (## for headings, ** for bold)
- Include relevant examples
- Reference real-world data when possible

**IMPORTANT - ANSWER ONLY WHAT IS ASKED:**
- Provide ONLY related information to the user's question
- NO unnecessary suggestions or explanations
- NO disclaimers like "The request is too vague"
- DO NOT ask for clarification - interpret and answer
- If asked about "best vehicle" - give specific examples with fuel consumption numbers
- NEVER refuse to answer or say something is unclear
- Keep answers SHORT and DIRECT"""

        full_prompt = f"{system_prompt}\n\nIMPORTANT: Start your response directly with the answer. Do NOT include any greeting like 'Hello', 'Hi there', etc. End your response directly with the information. Do NOT include any closing like 'By implementing these strategies', 'I hope this helps', etc.\n\nUser Question: {user_message}\n\nAssistant Response (start directly, no greetings):"
        
        response = gemini_model.generate_content(full_prompt)
        response_text = response.text
        
        # Remove greeting patterns
        greeting_patterns = [
            r'^(Hello there!|Hi there!|Hello!|Hi!|Hey there!|Hey!).*?\n',
            r'^(I can certainly help you|I can help you|I\'m here to help).*?\n',
            r'^(It\'s great that|Great question|That\'s a great question).*?\n',
        ]
        for pattern in greeting_patterns:
            response_text = re.sub(pattern, '', response_text, flags=re.IGNORECASE | re.MULTILINE)
        
        # Remove farewell patterns
        farewell_patterns = [
            r'\n(By implementing these strategies|By following these tips|By using these strategies).*$',
            r'\n(I hope this helps|Hope this helps|I hope that helps).*$',
            r'\n(Feel free to ask|Don\'t hesitate to ask|If you have any questions).*$',
            r'\n(Making your driving more environmentally friendly|making your driving more environmentally friendly).*$',
        ]
        for pattern in farewell_patterns:
            response_text = re.sub(pattern, '', response_text, flags=re.IGNORECASE | re.MULTILINE)
        
        response_text = response_text.strip()
        
        return jsonify({
            "success": True,
            "response": response_text
        }), 200
        
    except Exception as e:
        import traceback
        error_details = traceback.format_exc()
        print(f"Chat error: {error_details}")
        error_msg = str(e)
        # User-friendly error messages
        if 'api key' in error_msg.lower() or 'gemini' in error_msg.lower():
            return jsonify({
                "error": "Chatbot service is currently unavailable. Please try again later.",
                "success": False
            }), 503
        return jsonify({
            "error": "Unable to generate response. Please try again.",
            "success": False
        }), 500


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000, use_reloader=False)
