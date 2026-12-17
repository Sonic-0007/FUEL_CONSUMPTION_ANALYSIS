"""
Session management module
"""
import secrets
from datetime import datetime, timedelta
from database.connection import get_db

class SessionManager:
    """Manage user sessions"""
    
    @staticmethod
    def create_session(user_id: str) -> str:
        """Create a new session for a user"""
        db = get_db()
        sessions_collection = db['sessions']
        
        # Generate session ID
        session_id = secrets.token_urlsafe(32)
        
        # Session expires in 24 hours
        expires = datetime.utcnow() + timedelta(hours=24)
        
        # Create session document
        session_doc = {
            'session_id': session_id,
            'user_id': user_id,
            'created_at': datetime.utcnow(),
            'expires': expires
        }
        
        sessions_collection.insert_one(session_doc)
        
        return session_id
    
    @staticmethod
    def get_session(session_id: str) -> dict:
        """Get session by session ID"""
        db = get_db()
        sessions_collection = db['sessions']
        
        session = sessions_collection.find_one({
            'session_id': session_id,
            'expires': {'$gt': datetime.utcnow()}
        })
        
        if not session:
            return None
        
        return {
            'session_id': session['session_id'],
            'user_id': session['user_id'],
            'created_at': session['created_at'],
            'expires': session['expires']
        }
    
    @staticmethod
    def delete_session(session_id: str) -> bool:
        """Delete a session"""
        db = get_db()
        sessions_collection = db['sessions']
        
        result = sessions_collection.delete_one({'session_id': session_id})
        return result.deleted_count > 0
    
    @staticmethod
    def delete_user_sessions(user_id: str) -> int:
        """Delete all sessions for a user"""
        db = get_db()
        sessions_collection = db['sessions']
        
        result = sessions_collection.delete_many({'user_id': user_id})
        return result.deleted_count
    
    @staticmethod
    def extend_session(session_id: str) -> bool:
        """Extend session expiration"""
        db = get_db()
        sessions_collection = db['sessions']
        
        # Extend by 24 hours
        new_expires = datetime.utcnow() + timedelta(hours=24)
        
        result = sessions_collection.update_one(
            {'session_id': session_id},
            {'$set': {'expires': new_expires}}
        )
        
        return result.modified_count > 0

