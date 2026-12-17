# Fuel Consumption Prediction Application

A full-stack application for predicting vehicle fuel consumption using machine learning.

## 🚀 Quick Start

**For detailed instructions, see [HOW_TO_RUN.md](./HOW_TO_RUN.md)**

**Quick setup:**
1. Install backend: `cd backend && pip install -r requirements.txt`
2. Install frontend: `cd frontend && npm install`
3. Run backend: `cd backend && python app.py` (Terminal 1)
4. Run frontend: `cd frontend && npm run dev` (Terminal 2)
5. Open: http://localhost:3000

## Project Structure

```
FUEL_CONSUMPTION_ANALYSIS/
├── model/                # Model files and predictor code
│   ├── trained_model_lr.sav  # Trained ML model
│   ├── scaled_data.sav       # Scaler object
│   ├── predictor.py          # Model predictor class
│   └── __init__.py           # Package init
├── backend/              # Flask API
│   ├── app.py           # Main Flask application
│   └── requirements.txt # Python dependencies
├── frontend/            # React application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   ├── package.json     # Node dependencies
│   └── vite.config.js   # Vite configuration
├── data/                # Dataset
├── HOW_TO_RUN.md        # Detailed run instructions
├── QUICK_START.md       # Quick reference
└── README_SETUP.md      # This file
```

## Setup Instructions

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### Backend Setup (Flask)

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
```

3. Activate the virtual environment:
- Windows:
```bash
venv\Scripts\activate
```
- Linux/Mac:
```bash
source venv/bin/activate
```

4. Install Python dependencies:
```bash
pip install -r requirements.txt
```

5. Make sure the model files (`trained_model_lr.sav` and `scaled_data.sav`) are in the parent directory (FUEL_CONSUMPTION_ANALYSIS/)

6. Run the Flask server:
```bash
python app.py
```

The API will be available at `http://localhost:5000`

### Frontend Setup (React)

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install Node dependencies:
```bash
npm install
```

3. Create a `.env` file (optional, defaults to localhost:5000):
```env
VITE_API_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Running the Application

1. **Start the backend** (in one terminal):
```bash
cd backend
python app.py
```

2. **Start the frontend** (in another terminal):
```bash
cd frontend
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Health Check
- **GET** `/api/health`
- Returns API status

### Get Form Options
- **GET** `/api/options`
- Returns available options for form dropdowns

### Predict Fuel Consumption
- **POST** `/api/predict`
- Request body:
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
- Response:
```json
{
  "success": true,
  "prediction": {
    "fuel_consumption_l100km": 9.8,
    "fuel_consumption_mpg": 24.0,
    "efficiency_rating": "Good",
    "efficiency_rating_color": "blue",
    "estimated_co2_emissions_kg_per_100km": 22.64
  }
}
```

## Technologies Used

### Backend
- Flask - Web framework
- Flask-CORS - CORS support
- NumPy - Numerical computing
- scikit-learn - Machine learning
- Pickle - Model serialization

### Frontend
- React - UI library
- React Hook Form - Form management
- Zod - Schema validation
- Tailwind CSS - Styling
- Axios - HTTP client
- Vite - Build tool

## Features

- ✅ Beautiful, responsive UI with Tailwind CSS
- ✅ Form validation with Zod
- ✅ Real-time prediction
- ✅ Multiple metrics display (L/100km, MPG, CO2 emissions)
- ✅ Efficiency rating system
- ✅ User-friendly error handling
- ✅ Loading states and animations

