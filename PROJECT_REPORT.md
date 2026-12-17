# Fuel Consumption Analysis - Complete Project Report

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Technologies & Languages](#technologies--languages)
3. [Project Architecture](#project-architecture)
4. [Dependencies & Packages](#dependencies--packages)
5. [Machine Learning Model](#machine-learning-model)
6. [Project Structure](#project-structure)
7. [Features](#features)
8. [API Endpoints](#api-endpoints)
9. [Frontend Components](#frontend-components)
10. [Setup & Installation](#setup--installation)
11. [Configuration](#configuration)

---

## 📊 Project Overview

**Fuel Consumption Analysis** is a full-stack web application that predicts vehicle fuel consumption based on various vehicle specifications. The application features a modern React frontend, Flask backend API, and a machine learning model for accurate predictions. It also includes an AI-powered chatbot using Google Gemini API for answering fuel consumption and vehicle-related questions.

### Key Highlights
- **Real-time fuel consumption prediction** using Linear Regression ML model
- **Interactive web interface** with modern UI/UX
- **AI Chatbot** for automotive assistance
- **Responsive design** with dark theme
- **Smooth animations** and cursor effects
- **Form validation** with React Hook Form and Zod

---

## 💻 Technologies & Languages

### Programming Languages
- **Python 3.x** - Backend API, ML model training and prediction
- **JavaScript (ES6+)** - Frontend development
- **JSX** - React component syntax
- **CSS** - Styling with Tailwind CSS
- **Markdown** - Documentation

### Core Technologies

#### Backend
- **Flask 2.3.0+** - Python web framework for REST API
- **Flask-CORS 4.0.0+** - Cross-Origin Resource Sharing support
- **NumPy 1.20.3+** - Numerical computing
- **Pandas 1.3.4+** - Data manipulation and analysis
- **scikit-learn 1.0.0+** - Machine learning library

#### Frontend
- **React 18.2.0** - JavaScript UI library
- **React Router DOM 7.9.6** - Client-side routing
- **Vite 5.0.8** - Build tool and development server
- **Tailwind CSS 3.3.6** - Utility-first CSS framework

#### AI Integration
- **Google Generative AI (Gemini) 0.3.0+** - AI chatbot integration
- **Gemini 2.5 Flash Model** - Fast and efficient AI model

#### Development Tools
- **Node.js & npm** - Package management for frontend
- **Python pip** - Package management for backend
- **PostCSS 8.4.32** - CSS processing
- **Autoprefixer 10.4.16** - CSS vendor prefixing

---

## 🏗️ Project Architecture

### Architecture Pattern
**Full-Stack Application with Separation of Concerns**

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   HomePage   │  │ ChatbotPage  │  │  Components  │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                        │ HTTP Requests
                        ▼
┌─────────────────────────────────────────────────────────┐
│              Backend API (Flask)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  /api/predict│  │  /api/chat   │  │ /api/options │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ ML Predictor │  │ Gemini AI    │  │   Options    │
│   (Model)    │  │   (API)      │  │   Provider   │
└──────────────┘  └──────────────┘  └──────────────┘
```

### Data Flow
1. **User Input** → React Form (with validation)
2. **Form Submission** → Axios HTTP POST to Flask API
3. **API Processing** → ML Model Prediction / Gemini AI Response
4. **Response** → JSON data returned to frontend
5. **UI Update** → React state update and re-render

---

## 📦 Dependencies & Packages

### Backend Dependencies (`backend/requirements.txt`)

| Package | Version | Purpose |
|---------|---------|---------|
| `flask` | >=2.3.0 | Web framework for API |
| `flask-cors` | >=4.0.0 | CORS support for React frontend |
| `numpy` | >=1.20.3 | Numerical operations for ML |
| `pandas` | >=1.3.4 | Data processing |
| `scikit-learn` | >=1.0.0 | Machine learning algorithms |
| `google-generativeai` | >=0.3.0 | Google Gemini AI integration |
| `python-dotenv` | >=1.0.0 | Environment variable management |

### Frontend Dependencies (`frontend/package.json`)

#### Core Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^18.2.0 | UI library |
| `react-dom` | ^18.2.0 | React DOM rendering |
| `react-router-dom` | ^7.9.6 | Client-side routing |
| `axios` | ^1.6.2 | HTTP client for API calls |

#### Form & Validation
| Package | Version | Purpose |
|---------|---------|---------|
| `react-hook-form` | ^7.48.2 | Form state management |
| `@hookform/resolvers` | ^3.3.2 | Form validation resolvers |
| `zod` | ^3.22.4 | Schema validation |

#### UI Components (shadcn/ui)
| Package | Version | Purpose |
|---------|---------|---------|
| `@radix-ui/react-label` | ^2.1.8 | Accessible label component |
| `@radix-ui/react-select` | ^2.2.6 | Select dropdown component |
| `@radix-ui/react-separator` | ^1.1.8 | Separator component |
| `@radix-ui/react-slot` | ^1.2.4 | Slot component for composition |
| `class-variance-authority` | ^0.7.1 | Component variant management |
| `clsx` | ^2.1.1 | Conditional className utility |
| `tailwind-merge` | ^3.4.0 | Merge Tailwind classes |
| `tailwindcss-animate` | ^1.0.7 | Tailwind animation utilities |

#### UI Libraries
| Package | Version | Purpose |
|---------|---------|---------|
| `lucide-react` | ^0.553.0 | Icon library |
| `embla-carousel-react` | ^8.6.0 | Carousel/slider component |
| `react-markdown` | ^10.1.0 | Markdown rendering for chatbot |

#### Development Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| `@vitejs/plugin-react` | ^4.2.1 | Vite React plugin |
| `vite` | ^5.0.8 | Build tool and dev server |
| `tailwindcss` | ^3.3.6 | CSS framework |
| `postcss` | ^8.4.32 | CSS post-processor |
| `autoprefixer` | ^10.4.16 | CSS vendor prefixing |
| `@types/react` | ^18.2.43 | TypeScript types for React |
| `@types/react-dom` | ^18.2.17 | TypeScript types for React DOM |

---

## 🤖 Machine Learning Model

### Model Details

**Algorithm:** Linear Regression  
**Library:** scikit-learn  
**Training File:** `model/train_model.py`  
**Prediction Module:** `model/predictor.py`

### Model Features

#### Input Features (9 features total)
1. **Vehicle Class** (Ordinal Encoded) - 14 classes
   - Two-seater, Minicompact, Compact, Subcompact, Mid-size, Full-size, SUV: Small, SUV: Standard, Minivan, Station wagon: Small, Station wagon: Mid-size, Pickup truck: Small, Special purpose vehicle, Pickup truck: Standard

2. **Engine Size (L)** - Numeric (1.0 - 8.0 L)

3. **Cylinders** - Numeric (1 - 16)

4. **Transmission** (Ordinal Encoded) - 5 types
   - AV (Continuously Variable), AM (Automated Manual), M (Manual), AS (Automatic with Select Shift), A (Automatic)

5. **CO2 Rating** - Numeric (1 - 10, where 10 is best)

6. **Fuel Type** (One-Hot Encoded) - 4 types
   - D (Diesel), E (Ethanol), X (Regular Gasoline), Z (Premium Gasoline)

### Data Preprocessing

1. **Data Cleaning:**
   - Removed null values
   - Imputed missing CO2 ratings based on fuel consumption ranges
   - Standardized transmission codes

2. **Feature Engineering:**
   - Ordinal encoding for Vehicle Class and Transmission
   - One-hot encoding for Fuel Type
   - Standard scaling (StandardScaler) for all features

3. **Outlier Removal:**
   - IQR (Interquartile Range) method
   - Removed values outside 1.5 × IQR

4. **Train-Test Split:**
   - 75% training, 25% testing
   - Random state: 51

### Model Files

- **`trained_model_lr.sav`** - Pickled Linear Regression model
- **`scaled_data.sav`** - Pickled StandardScaler for feature scaling
- **`train_model.py`** - Complete model training script
- **`predictor.py`** - Prediction class for production use

### Model Performance

The model uses Linear Regression which provides:
- Fast inference time
- Interpretable results
- Good performance for regression tasks
- R² score and accuracy metrics available in training output

---

## 📁 Project Structure

```
FUEL_CONSUMPTION_ANALYSIS/
│
├── backend/                    # Flask Backend API
│   ├── app.py                 # Main Flask application
│   └── requirements.txt       # Python dependencies
│
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── ui/           # shadcn/ui components
│   │   │   ├── AnimatedCursor.jsx
│   │   │   ├── Chatbot.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── FuelConsumptionForm.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── PredictionResult.jsx
│   │   │   ├── Reviews.jsx
│   │   │   └── ScrollAnimations.jsx
│   │   ├── pages/            # Page components
│   │   │   ├── HomePage.jsx
│   │   │   └── ChatbotPage.jsx
│   │   ├── data/             # Static data
│   │   │   └── constants.js
│   │   ├── lib/              # Utilities
│   │   │   └── utils.js
│   │   ├── App.jsx           # Main app component
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Global styles
│   ├── package.json          # Node.js dependencies
│   ├── vite.config.js        # Vite configuration
│   ├── tailwind.config.js    # Tailwind CSS configuration
│   └── jsconfig.json         # JavaScript path aliases
│
├── model/                     # Machine Learning Model
│   ├── predictor.py          # Prediction class
│   ├── train_model.py        # Model training script
│   ├── trained_model_lr.sav  # Trained model (pickle)
│   └── scaled_data.sav       # Scaler (pickle)
│
├── data/                      # Dataset
│   └── final_data.csv        # Training data
│
├── images/                    # Image assets
│   └── [various images]
│
├── .env                       # Environment variables (create this)
├── README.md                  # Project documentation
├── PROJECT_REPORT.md         # This file
└── GEMINI_SETUP.md           # Gemini API setup guide
```

---

## ✨ Features

### 1. Fuel Consumption Prediction
- **Input Form:** User-friendly form with validation
- **Real-time Prediction:** Instant results after form submission
- **Detailed Results:**
  - Fuel consumption in L/100km
  - MPG (Miles Per Gallon) conversion
  - Efficiency rating (Excellent/Good/Average/Poor)
  - Estimated CO2 emissions
  - Tips for better fuel efficiency

### 2. AI Chatbot
- **Gemini AI Integration:** Powered by Google Gemini 2.5 Flash
- **Specialized Knowledge:** Fine-tuned for fuel consumption and vehicle questions
- **Markdown Support:** Formatted responses with lists and headings
- **No Greetings/Farewells:** Direct, professional responses
- **Separate Page:** Dedicated chatbot page (`/chatbot`)

### 3. User Interface
- **Dark Theme:** Modern dark color scheme throughout
- **Responsive Design:** Works on desktop, tablet, and mobile
- **Smooth Animations:**
  - Scroll-triggered animations
  - Animated cursor (desktop only)
  - Smooth transitions
- **Hero Carousel:** Image carousel with vehicle information
- **Reviews Section:** User testimonials in a carousel
- **Modern Components:** shadcn/ui components with custom styling

### 4. Form Validation
- **React Hook Form:** Efficient form state management
- **Zod Validation:** Schema-based validation
- **Real-time Feedback:** Error messages and validation states
- **Input Constraints:** Range validation for numeric inputs

### 5. Navigation
- **React Router:** Client-side routing
- **Header Navigation:** Links to Home and Chatbot
- **Smooth Scrolling:** CSS smooth scroll behavior

---

## 🔌 API Endpoints

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Health Check
```
GET /api/health
```
**Response:**
```json
{
  "status": "healthy",
  "message": "API is running",
  "model_loaded": true,
  "scaler_loaded": true
}
```

#### 2. Predict Fuel Consumption
```
POST /api/predict
```
**Request Body:**
```json
{
  "vehicle_class": "Compact",
  "engine_size": 2.4,
  "cylinders": 4,
  "transmission": "AV",
  "co2_rating": 6,
  "fuel_type": "X"
}
```
**Response:**
```json
{
  "success": true,
  "prediction": {
    "fuel_consumption_l100km": 8.5,
    "fuel_consumption_mpg": 27.67,
    "efficiency_rating": "Good",
    "efficiency_rating_color": "blue",
    "estimated_co2_emissions_kg_per_100km": 19.64
  }
}
```

#### 3. Get Form Options
```
GET /api/options
```
**Response:**
```json
{
  "vehicle_classes": ["Two-seater", "Compact", ...],
  "transmissions": ["AV", "AM", "M", "AS", "A"],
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
```

#### 4. Chatbot
```
POST /api/chat
```
**Request Body:**
```json
{
  "message": "How can I improve my fuel efficiency?"
}
```
**Response:**
```json
{
  "success": true,
  "response": "Here are several ways to improve fuel efficiency:\n\n1. **Maintain Proper Tire Pressure**\n..."
}
```

---

## 🎨 Frontend Components

### Page Components
- **`HomePage.jsx`** - Main landing page with Hero, Form, Reviews, Footer
- **`ChatbotPage.jsx`** - Dedicated chatbot page

### UI Components
- **`Header.jsx`** - Navigation bar
- **`Hero.jsx`** - Hero section with carousel
- **`FuelConsumptionForm.jsx`** - Main prediction form
- **`PredictionResult.jsx`** - Results display component
- **`Reviews.jsx`** - User reviews carousel
- **`Footer.jsx`** - Footer component
- **`Chatbot.jsx`** - AI chatbot interface
- **`AnimatedCursor.jsx`** - Custom cursor animation (desktop)
- **`ScrollAnimations.jsx`** - Scroll-triggered animations

### shadcn/ui Components
- **`button.jsx`** - Button component
- **`card.jsx`** - Card component
- **`carousel.jsx`** - Carousel/slider component
- **`input.jsx`** - Input field component
- **`label.jsx`** - Label component
- **`separator.jsx`** - Separator component

---

## 🚀 Setup & Installation

### Prerequisites
- **Python 3.8+** installed
- **Node.js 16+** and npm installed
- **Google Gemini API Key** (for chatbot feature)

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Create virtual environment (recommended):**
```bash
python -m venv venv
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Create `.env` file:**
```env
GEMINI_API_KEY=your-gemini-api-key-here
```

5. **Run the Flask server:**
```bash
python app.py
```
Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run development server:**
```bash
npm run dev
```
Frontend runs on `http://localhost:5173` (or another port if 5173 is busy)

### Model Setup

The model files (`trained_model_lr.sav` and `scaled_data.sav`) should already be present in the `model/` directory. If you need to retrain:

```bash
cd model
python train_model.py
```

---

## ⚙️ Configuration

### Environment Variables

**Backend `.env` file:**
```env
GEMINI_API_KEY=your-api-key-here
```

### Frontend Configuration

**`vite.config.js`** - Vite build configuration  
**`tailwind.config.js`** - Tailwind CSS customization  
**`jsconfig.json`** - Path aliases (`@` → `src`)

### API Configuration

**Backend CORS:** Configured to allow requests from React frontend  
**Port:** Backend runs on port 5000, Frontend on port 5173

---

## 📝 Additional Notes

### Model Training
- The model is trained on `data/final_data.csv`
- Training script: `model/train_model.py`
- Model uses Linear Regression from scikit-learn
- Features are preprocessed and scaled before prediction

### Styling
- **Tailwind CSS** for utility-first styling
- **Custom CSS** in `index.css` for:
  - Dark theme variables
  - Scrollbar styling
  - Markdown prose styling
  - Native select styling
- **Border radius:** 16px (rounded-2xl) for inputs and buttons
- **Primary color:** `#000E99` (blue)

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile devices
- Animated cursor only on desktop (hover-capable devices)

---

## 📄 License

This project is for educational and demonstration purposes.

---

## 👨‍💻 Development

### Project Status
✅ **Complete and Functional**
- Backend API working
- Frontend UI complete
- ML model integrated
- AI chatbot functional
- All features implemented

### Future Enhancements (Optional)
- User authentication
- Prediction history
- Export predictions to PDF
- More ML models comparison
- Real-time data updates

---

**Report Generated:** Complete project documentation  
**Last Updated:** Current date  
**Version:** 1.0.0


