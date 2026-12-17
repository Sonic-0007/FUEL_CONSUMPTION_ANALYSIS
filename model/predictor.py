"""
Model Predictor Module
Handles loading and using the trained ML model for fuel consumption prediction
"""
import os
import numpy as np
import pickle as pk


class FuelConsumptionPredictor:
    """Class to handle fuel consumption predictions using the trained model"""
    
    def __init__(self, model_dir=None):
        """
        Initialize the predictor with model files
        
        Args:
            model_dir: Directory containing model files. If None, uses default location.
        """
        if model_dir is None:
            # Default: model folder in the same directory as this file
            model_dir = os.path.dirname(os.path.abspath(__file__))
        
        self.model_path = os.path.join(model_dir, "trained_model_lr.sav")
        self.scaler_path = os.path.join(model_dir, "scaled_data.sav")
        
        # Load model and scaler
        self._load_model()
    
    def _load_model(self):
        """Load the trained model and scaler from files"""
        try:
            if not os.path.exists(self.model_path):
                raise FileNotFoundError(f"Model file not found: {self.model_path}")
            if not os.path.exists(self.scaler_path):
                raise FileNotFoundError(f"Scaler file not found: {self.scaler_path}")
            
            self.model = pk.load(open(self.model_path, "rb"))
            self.scaler = pk.load(open(self.scaler_path, "rb"))
            print(f"[OK] Model loaded successfully from: {self.model_path}")
            print(f"[OK] Scaler loaded successfully from: {self.scaler_path}")
        except Exception as e:
            print(f"[ERROR] Error loading model: {e}")
            raise
    
    def convert_input(self, vehicle_class, engine_size, cylinders, transmission, co2_rating, fuel_type, vehicle_age=0, mileage=0):
        """
        Convert user inputs to model-ready format
        
        Args:
            vehicle_class: Vehicle class string
            engine_size: Engine size in liters (float)
            cylinders: Number of cylinders (int)
            transmission: Transmission type string
            co2_rating: CO2 rating (int, 1-10)
            fuel_type: Fuel type string (D, E, X, Z)
            vehicle_age: Age of the vehicle in years (default: 0 for brand new)
            mileage: Mileage / Kilometers driven (default: 0 km)
        
        Returns:
            numpy array: Prepared feature array (11 features)
        """
        vehicle_classes = [
            'Two-seater', 'Minicompact', 'Compact', 'Subcompact', 'Mid-size', 'Full-size',
            'SUV: Small', 'SUV: Standard', 'Minivan', 'Station wagon: Small',
            'Station wagon: Mid-size', 'Pickup truck: Small', 'Special purpose vehicle',
            'Pickup truck: Standard'
        ]
        transmissions = ['AV', 'AM', 'M', 'AS', 'A']
        fuel_types = ["D", "E", "X", "Z"]
        
        features = []
        
        # 1. Vehicle Class
        if vehicle_class in vehicle_classes:
            features.append(vehicle_classes.index(vehicle_class))
        else:
            features.append(0)
        
        # 2. Engine Size
        features.append(float(engine_size))
        
        # 3. Cylinders
        features.append(float(cylinders))
        
        # 4. Transmission
        if transmission in transmissions:
            features.append(transmissions.index(transmission))
        else:
            features.append(0)
        
        # 5. CO2 Rating
        features.append(float(co2_rating))

        # 6. Vehicle Age (years)
        features.append(float(vehicle_age))

        # 7. Mileage (km)
        features.append(float(mileage))
        
        # 8-11. Fuel Type (one-hot encoding: D, E, X, Z)
        if fuel_type in fuel_types:
            fuel_idx = fuel_types.index(fuel_type)
            if fuel_idx == 0:    # D - Diesel
                features.extend([1, 0, 0, 0])
            elif fuel_idx == 1:  # E - Ethanol
                features.extend([0, 1, 0, 0])
            elif fuel_idx == 2:  # X - Regular Gasoline
                features.extend([0, 0, 1, 0])
            elif fuel_idx == 3:  # Z - Premium Gasoline
                features.extend([0, 0, 0, 1])
        else:
            features.extend([0, 0, 1, 0])
        
        arr = np.asarray(features).reshape(1, -1)
        arr_scaled = self.scaler.transform(arr)
        return arr_scaled
    
    def predict(self, vehicle_class, engine_size, cylinders, transmission, co2_rating, fuel_type, vehicle_age=0, mileage=0):
        """
        Predict fuel consumption taking vehicle age and mileage wear & tear into account
        """
        features = self.convert_input(
            vehicle_class, engine_size, cylinders, transmission, co2_rating, fuel_type, vehicle_age, mileage
        )
        prediction = self.model.predict(features)
        return round(float(prediction[0]), 2)
    
    def get_model_info(self):
        """Get information about the loaded model"""
        return {
            "model_path": self.model_path,
            "scaler_path": self.scaler_path,
            "model_type": type(self.model).__name__,
            "model_loaded": hasattr(self, 'model'),
            "scaler_loaded": hasattr(self, 'scaler')
        }

