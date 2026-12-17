"""
Prediction service for storing and retrieving prediction history
"""
from datetime import datetime
from database.connection import get_db
from bson import ObjectId

class PredictionService:
    """Service class for prediction history management"""
    
    @staticmethod
    def save_prediction(user_id: str, input_data: dict, prediction_result: dict) -> dict:
        """Save a prediction to the database"""
        db = get_db()
        predictions_collection = db['predictions']
        
        prediction_doc = {
            'user_id': user_id,
            'input': {
                'vehicle_class': input_data.get('vehicle_class'),
                'engine_size': input_data.get('engine_size'),
                'cylinders': input_data.get('cylinders'),
                'transmission': input_data.get('transmission'),
                'co2_rating': input_data.get('co2_rating'),
                'fuel_type': input_data.get('fuel_type')
            },
            'result': {
                'fuel_consumption_l100km': prediction_result.get('fuel_consumption_l100km'),
                'fuel_consumption_mpg': prediction_result.get('fuel_consumption_mpg'),
                'efficiency_rating': prediction_result.get('efficiency_rating'),
                'efficiency_rating_color': prediction_result.get('efficiency_rating_color'),
                'estimated_co2_emissions_kg_per_100km': prediction_result.get('estimated_co2_emissions_kg_per_100km')
            },
            'created_at': datetime.utcnow()
        }
        
        result = predictions_collection.insert_one(prediction_doc)
        
        return {
            'id': str(result.inserted_id),
            'user_id': user_id,
            'input': prediction_doc['input'],
            'result': prediction_doc['result'],
            'created_at': prediction_doc['created_at'].isoformat()
        }
    
    @staticmethod
    def get_user_predictions(user_id: str, limit: int = 50) -> list:
        """Get all predictions for a user"""
        db = get_db()
        predictions_collection = db['predictions']
        
        predictions = predictions_collection.find(
            {'user_id': user_id}
        ).sort('created_at', -1).limit(limit)
        
        result = []
        for pred in predictions:
            result.append({
                'id': str(pred['_id']),
                'user_id': pred['user_id'],
                'input': pred.get('input', {}),
                'result': pred.get('result', {}),
                'created_at': pred.get('created_at', datetime.utcnow()).isoformat()
            })
        
        return result
    
    @staticmethod
    def delete_prediction(prediction_id: str, user_id: str) -> bool:
        """Delete a prediction (only if it belongs to the user)"""
        db = get_db()
        predictions_collection = db['predictions']
        
        try:
            result = predictions_collection.delete_one({
                '_id': ObjectId(prediction_id),
                'user_id': user_id
            })
            return result.deleted_count > 0
        except Exception:
            return False

