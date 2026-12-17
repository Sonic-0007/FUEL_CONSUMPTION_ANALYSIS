"""
MongoDB connection module
"""
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, OperationFailure
import os

# Get MongoDB URI from environment or use default
MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/fuel_consumption_db')

# Global client instance
_client = None
_db = None

def get_client():
    """Get or create MongoDB client"""
    global _client
    if _client is None:
        try:
            _client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=10000)
            # Test connection
            _client.admin.command('ping')
            print("[OK] MongoDB connection established successfully")
        except OperationFailure as e:
            # This is an authentication/authorization error
            error_code = e.code
            error_msg = str(e)
            print("[ERROR] MongoDB Authentication Failed!")
            print(f"   Error Code: {error_code}")
            print(f"   Error: {error_msg}")
            print()
            print("   Fix Steps:")
            print("   1. Go to MongoDB Atlas -> Database Access")
            print("      - Check if user 'djalok559552' exists")
            print("      - Verify the password matches your .env file")
            print("      - Reset password if needed")
            print("      - Ensure user has 'Atlas admin' or 'Read and write' role")
            print()
            print("   2. Go to MongoDB Atlas -> Network Access")
            print("      - Click 'Add IP Address'")
            print("      - Click 'Add Current IP Address' (or use 0.0.0.0/0 for all)")
            print("      - Click 'Confirm'")
            print()
            print("   3. Check your .env file in backend folder:")
            print("      - MONGO_URI=mongodb+srv://djalok559552:YOUR_PASSWORD@cluster0.5mtxx8l.mongodb.net/fuel_consumption_db")
            print("      - Make sure password is correct (no extra spaces)")
            print()
            raise ConnectionFailure("MongoDB authentication failed. Please check credentials and IP whitelist.")
        except ConnectionFailure as e:
            error_msg = str(e).lower()
            if 'timeout' in error_msg or 'timed out' in error_msg:
                print("[ERROR] MongoDB Connection Timeout!")
                print("   Possible reasons:")
                print("   1. Internet connection issue")
                print("   2. MongoDB Atlas cluster is paused")
                print("   3. Firewall blocking connection")
                print("   4. IP address not whitelisted")
            else:
                print(f"[ERROR] MongoDB connection failed: {e}")
            raise
        except Exception as e:
            error_msg = str(e).lower()
            if 'authentication' in error_msg or 'bad auth' in error_msg or 'atlaserror' in error_msg:
                print("[ERROR] MongoDB Authentication Failed!")
                print("   Check your username and password in .env file")
                print("   Also check MongoDB Atlas -> Network Access -> IP whitelist")
            else:
                print(f"[ERROR] MongoDB connection error: {e}")
            raise ConnectionFailure(f"Database connection error: {e}")
    return _client

def get_db():
    """Get database instance"""
    global _db
    if _db is None:
        client = get_client()
        # Extract database name from URI or use default
        # Handle URI format: mongodb+srv://user:pass@host/database?query
        if '/' in MONGO_URI:
            # Get the part after the last / and before any ?
            db_part = MONGO_URI.split('/')[-1]
            # Remove query parameters if present
            db_name = db_part.split('?')[0] if '?' in db_part else db_part
            # If empty or just query params, use default
            if not db_name or db_name == '':
                db_name = 'fuel_consumption_db'
        else:
            db_name = 'fuel_consumption_db'
        _db = client[db_name]
    return _db

def init_db():
    """Initialize database with collections and indexes"""
    try:
        db = get_db()
        
        # Create collections if they don't exist
        collections = ['users', 'sessions', 'predictions']
        
        for collection_name in collections:
            if collection_name not in db.list_collection_names():
                db.create_collection(collection_name)
                print(f"[OK] Created collection: {collection_name}")
        
        # Create indexes
        users_collection = db['users']
        try:
            users_collection.create_index('email', unique=True)
            users_collection.create_index('created_at')
        except Exception:
            pass  # Indexes might already exist
        
        sessions_collection = db['sessions']
        try:
            sessions_collection.create_index('session_id', unique=True)
            sessions_collection.create_index('expires', expireAfterSeconds=0)
        except Exception:
            pass  # Indexes might already exist
        
        predictions_collection = db['predictions']
        try:
            predictions_collection.create_index('user_id')
            predictions_collection.create_index('created_at')
        except Exception:
            pass  # Indexes might already exist
        
        print("[OK] Database initialized successfully")
    except Exception as e:
        print(f"[WARNING] Database initialization warning: {e}")
        print("   Make sure MongoDB is running and MONGO_URI is correct in .env file")

