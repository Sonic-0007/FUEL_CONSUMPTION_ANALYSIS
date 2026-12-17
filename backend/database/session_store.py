"""
MongoDB session store for Flask-Session
"""
from datetime import datetime, timedelta
from database.connection import get_db

class MongoSessionStore:
    """MongoDB-based session store for Flask-Session"""
    
    def __init__(self):
        self.db = get_db()
        self.collection = self.db['sessions']
        # Create TTL index for automatic expiration
        try:
            self.collection.create_index('expires', expireAfterSeconds=0)
        except Exception:
            pass  # Index might already exist
    
    def get(self, session_id):
        """Get session data"""
        session = self.collection.find_one({
            'session_id': session_id,
            'expires': {'$gt': datetime.utcnow()}
        })
        
        if session:
            return session.get('data', {})
        return None
    
    def set(self, session_id, data, expires=None):
        """Set session data"""
        if expires is None:
            expires = datetime.utcnow() + timedelta(hours=24)
        
        self.collection.update_one(
            {'session_id': session_id},
            {
                '$set': {
                    'data': data,
                    'expires': expires,
                    'updated_at': datetime.utcnow()
                }
            },
            upsert=True
        )
    
    def delete(self, session_id):
        """Delete session"""
        self.collection.delete_one({'session_id': session_id})
    
    def clear(self):
        """Clear all sessions"""
        self.collection.delete_many({})

