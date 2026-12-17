"""
User service for authentication operations
"""
import bcrypt
from datetime import datetime
from database.connection import get_db
from bson import ObjectId
from pymongo.errors import ConnectionFailure, DuplicateKeyError

class UserService:
    """Service class for user authentication and management"""
    
    @staticmethod
    def hash_password(password: str) -> str:
        """Hash a password using bcrypt"""
        salt = bcrypt.gensalt()
        hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
        return hashed.decode('utf-8')
    
    @staticmethod
    def verify_password(password: str, hashed: str) -> bool:
        """Verify a password against a hash"""
        return bcrypt.checkpw(
            password.encode('utf-8'),
            hashed.encode('utf-8')
        )
    
    @staticmethod
    def create_user(name: str, email: str, password: str) -> dict:
        """Create a new user"""
        try:
            db = get_db()
            users_collection = db['users']
            
            # Check if user already exists
            if users_collection.find_one({'email': email}):
                raise ValueError('User with this email already exists')
            
            # Hash password
            hashed_password = UserService.hash_password(password)
            
            # Create user document
            user_doc = {
                'name': name,
                'email': email,
                'password': hashed_password,
                'created_at': datetime.utcnow(),
                'updated_at': datetime.utcnow()
            }
            
            # Insert user
            result = users_collection.insert_one(user_doc)
            
            # Return user without password
            user = users_collection.find_one({'_id': result.inserted_id})
            return {
                'id': str(user['_id']),
                'name': user['name'],
                'email': user['email'],
                'created_at': user['created_at'].isoformat()
            }
        except ConnectionFailure:
            raise ConnectionFailure('Database connection failed. Please try again later.')
        except DuplicateKeyError:
            raise ValueError('User with this email already exists')
        except Exception as e:
            # Re-raise ValueError as-is, wrap others
            if isinstance(e, ValueError):
                raise
            raise Exception('Unable to create user. Please try again.')
    
    @staticmethod
    def authenticate_user(email: str, password: str) -> dict:
        """Authenticate a user"""
        try:
            db = get_db()
            users_collection = db['users']
            
            # Find user by email
            user = users_collection.find_one({'email': email})
            
            if not user:
                raise ValueError('Invalid email or password')
            
            # Verify password
            if not UserService.verify_password(password, user['password']):
                raise ValueError('Invalid email or password')
            
            # Update last login
            users_collection.update_one(
                {'_id': user['_id']},
                {'$set': {'updated_at': datetime.utcnow()}}
            )
            
            # Return user without password
            return {
                'id': str(user['_id']),
                'name': user['name'],
                'email': user['email'],
                'created_at': user['created_at'].isoformat()
            }
        except ConnectionFailure:
            raise ConnectionFailure('Database connection failed. Please try again later.')
        except ValueError:
            # Re-raise authentication errors as-is
            raise
        except Exception:
            raise ValueError('Invalid email or password')
    
    @staticmethod
    def get_user_by_id(user_id: str) -> dict:
        """Get user by ID"""
        db = get_db()
        users_collection = db['users']
        
        try:
            user = users_collection.find_one({'_id': ObjectId(user_id)})
            if not user:
                return None
            
            return {
                'id': str(user['_id']),
                'name': user['name'],
                'email': user['email'],
                'created_at': user['created_at'].isoformat()
            }
        except Exception:
            return None
    
    @staticmethod
    def get_user_by_email(email: str) -> dict:
        """Get user by email"""
        db = get_db()
        users_collection = db['users']
        
        user = users_collection.find_one({'email': email})
        if not user:
            return None
        
        return {
            'id': str(user['_id']),
            'name': user['name'],
            'email': user['email'],
            'created_at': user['created_at'].isoformat()
        }
    
    @staticmethod
    def update_user(user_id: str, name: str = None, email: str = None) -> dict:
        """Update user information"""
        db = get_db()
        users_collection = db['users']
        
        update_data = {'updated_at': datetime.utcnow()}
        
        if name:
            update_data['name'] = name
        if email:
            # Check if email is already taken by another user
            existing_user = users_collection.find_one({
                'email': email,
                '_id': {'$ne': ObjectId(user_id)}
            })
            if existing_user:
                raise ValueError('Email already in use by another account')
            update_data['email'] = email
        
        result = users_collection.update_one(
            {'_id': ObjectId(user_id)},
            {'$set': update_data}
        )
        
        if result.modified_count == 0:
            raise ValueError('User not found or no changes made')
        
        # Return updated user
        user = users_collection.find_one({'_id': ObjectId(user_id)})
        return {
            'id': str(user['_id']),
            'name': user['name'],
            'email': user['email'],
            'created_at': user['created_at'].isoformat()
        }

