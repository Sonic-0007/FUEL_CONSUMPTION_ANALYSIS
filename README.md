# Fuel Consumption Prediction Using Machine Learning

A Machine Learning–based web application that predicts vehicle fuel consumption (L/100 km and MPG), estimates CO₂ emissions, and provides an efficiency rating from vehicle specifications.

**Author:** Mahesh Suresh Chaudhari  
**Guide:** Prof. Rupali Yewale  
**Department:** CSE (Artificial Intelligence and Machine Learning)  
**College:** G H Raisoni College of Engineering and Management, Jalgaon — 425002 (MS)  
**Academic Year:** 2026–2027

📄 **Full Project Report:** [PROJECT_REPORT_FINAL.pdf](PROJECT_REPORT_FINAL.pdf)

---

## 📌 Overview

Fuel consumption has become an important factor in today's automotive industry due to rising fuel prices, environmental concerns, and the need for efficient vehicle usage. Many people still rely on rough estimates, manual calculations, or generic manufacturer data to understand how much fuel their vehicle will consume. These traditional methods are often inaccurate because they do not consider real-world vehicle parameters such as engine size, cylinders, vehicle class, transmission type, CO₂ emission rating, and fuel type.

This project proposes a **Machine Learning–based Fuel Consumption Prediction System** that provides accurate, data-driven predictions for any vehicle. A **Linear Regression** model is trained on real automobile specifications and served through a **Flask REST API**, with a modern **React + Tailwind CSS** frontend.

---

## ✨ Key Features

- **ML Prediction Engine** — predicts fuel consumption using engine size, cylinders, vehicle class, transmission, CO₂ rating, and fuel type.
- **Real-Time Insights** — returns fuel consumption (L/100 km), MPG, CO₂ emissions, and an efficiency rating (Excellent / Good / Average / Poor).
- **AI-Powered Chatbot** — Gemini AI assistant for fuel-efficiency guidance and vehicle maintenance suggestions.
- **User Authentication** — secure signup/login with JWT + HttpOnly cookies, sessions stored in MongoDB.
- **Prediction History** — stores past predictions and shows statistics such as average fuel consumption and average CO₂ emission.
- **Profile Management** — users can view and update their profile information.
- **Form Validation** — React Hook Form + Zod validation for clean user input.
- **Responsive UI** — React + Tailwind CSS with Framer Motion animations.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Machine Learning** | Python, scikit-learn (`LinearRegression`), NumPy, Pandas, Pickle |
| **Backend** | Flask, Flask-CORS, Google Gemini API |
| **Database** | MongoDB |
| **Frontend** | React.js (Vite), Tailwind CSS, Axios, React Hook Form, Zod, Framer Motion |

---

## 🤖 Machine Learning Model

| Property | Value |
|---|---|
| Algorithm | Linear Regression (Ordinary Least Squares) |
| Features | Vehicle Class, Engine Size, Cylinders, Transmission, CO₂ Rating, Fuel Type |
| Encoded Features | 9 (ordinal + one-hot encoding) |
| Dataset | ~947 vehicle records (Natural Resources Canada fuel consumption data) |
| Train/Test Split | 75% / 25% (random state 51) |
| Preprocessing | Missing value handling, IQR outlier removal, encoding, `StandardScaler` |
| Training R² | 0.85 – 0.90 |
| Testing R² | 0.82 – 0.87 |
| MAE | ~1.2 L/100 km |
| RMSE | ~1.8 L/100 km |
| MAPE | ~12 – 15% |
| Models compared | Linear Regression (selected), Decision Tree, Random Forest |

**Why Linear Regression?** It gave the highest accuracy, fastest prediction (< 5 ms), lightest model footprint, and best interpretability among the evaluated models.

---

## 📊 Exploratory Data Analysis

- Before EDA, data wrangling was performed (missing values, duplicates, outliers removed).
- Univariate & Bivariate analysis was carried out to understand the features.

### Univariate Analysis

- Number of vehicles present in each Transmission type:

<img src="images/rWBj1FLmYy.jpg" alt="Transmission count">

- Most vehicles consume fuel in the range of 7 to 14 liters per 100 km:

<img src="images/GNPrWaBHJb.png" alt="Fuel consumption distribution">

For in-depth EDA, see the notebook: [FUEL_CONSUMPTION_ANALYSIS_FILE.ipynb](FUEL_CONSUMPTION_ANALYSIS_FILE.ipynb)

### Bivariate Analysis

- Pair plot showing scatter plots between all features:

<img src="images/WIQ5l2SV3x.png" alt="Pair plot">

- As the number of cylinders increases, fuel consumption also increases:

<img src="images/PY7pHl2hHh.png" alt="Cylinders vs fuel consumption">

- Correlation heatmap between all dataset features:

<img src="images/7Jcc6Gaz2w.png" alt="Correlation heatmap">

---

## 🧠 Model Comparison

Linear Regression, Decision Tree, and Random Forest were trained and evaluated using R², RMSE, and MAE. Linear Regression was selected as the final model.

<img src="images/ujG4xnDxrx.png" alt="Model comparison">

- Model serialization: Pickle (`.sav` files in `model/`)
- Model files: `model/trained_model_lr.sav`, `model/scaled_data.sav`

---

## 🏗️ System Architecture

```
React + Tailwind Frontend (Vite, port 3000)
        │  Axios (withCredentials)
        ▼
Flask REST API (port 5000)
   ├── ML Predictor (Linear Regression + StandardScaler)
   ├── MongoDB (users, sessions, prediction history)
   └── Google Gemini API (AI chatbot)
```

### Project Structure

```
FUEL_CONSUMPTION_ANALYSIS/
├── backend/                  # Flask API
│   ├── app.py                # Main Flask application & routes
│   ├── config.py             # Configuration
│   ├── auth/                 # User service, session manager, prediction service
│   └── database/             # MongoDB connection & session store
├── frontend/                 # React + Vite application
│   ├── src/components/       # UI components (form, header, chatbot, reviews, etc.)
│   ├── src/pages/            # Home, Login, Signup, Profile, History, Chatbot, About
│   └── vite.config.js
├── model/                    # Trained model, scaler & predictor
│   ├── trained_model_lr.sav
│   ├── scaled_data.sav
│   ├── predictor.py
│   └── train_model.py
├── data/                     # Dataset
├── images/                   # EDA & UI screenshots
├── app.py                    # Streamlit prototype
├── PROJECT_REPORT_FINAL.pdf  # Final project report
├── run_all.bat               # Start backend + frontend (Windows)
└── requirements.txt
```

---

## 🚀 Getting Started

### Prerequisites

- Python 3.8+
- Node.js 16+ and npm
- MongoDB (local or MongoDB Atlas)
- Google Gemini API key (optional, for chatbot)

### 1. Backend Setup

```bash
cd backend
# create and activate a virtual environment (recommended)
pip install -r requirements.txt
```

Create `backend/.env` (do **not** commit this file):

```env
GEMINI_API_KEY=your_gemini_api_key_here
SECRET_KEY=your_secret_key_here
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/fuel_consumption_db
```

Run the backend:

```bash
python app.py
```

Backend runs at **http://localhost:5000**  
Health check: **http://localhost:5000/api/health**

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at **http://localhost:3000**

### Quick Start (Windows)

Double-click `run_all.bat` (or run `start_backend.bat` and `start_frontend.bat`) to start both servers.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check (model & scaler status) |
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user |
| GET | `/api/auth/me` | Current logged-in user |
| PUT | `/api/auth/update` | Update profile |
| POST | `/api/predict` | Predict fuel consumption |
| GET | `/api/predictions/history` | User prediction history |
| GET | `/api/options` | Available form options |
| POST | `/api/chat` | Gemini AI chatbot |

### Example Prediction

```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"vehicle_class":"Compact","engine_size":2.4,"cylinders":4,"transmission":"AV","co2_rating":6,"fuel_type":"X"}'
```

Response:

```json
{
  "success": true,
  "prediction": {
    "fuel_consumption_l100km": 8.25,
    "fuel_consumption_mpg": 28.51,
    "estimated_co2_emissions_kg_per_100km": 19.06,
    "efficiency_rating": "Good",
    "efficiency_rating_color": "blue"
  }
}
```

---

## 📖 Documentation

- [HOW_TO_RUN.md](HOW_TO_RUN.md) — step-by-step setup guide
- [GEMINI_SETUP.md](GEMINI_SETUP.md) — Gemini API setup
- [PAGES_DOCUMENTATION.md](PAGES_DOCUMENTATION.md) — UI pages overview
- [PERFORMANCE_ANALYSIS.md](PERFORMANCE_ANALYSIS.md) — model performance analysis
- [PROJECT_REPORT.md](PROJECT_REPORT.md) — detailed project report
- [PROJECT_REPORT_FINAL.pdf](PROJECT_REPORT_FINAL.pdf) — final formatted report

---

## 📚 References

Key textbooks and papers used in this project are listed in Chapter 7 of [PROJECT_REPORT_FINAL.pdf](PROJECT_REPORT_FINAL.pdf).

---

## 👤 Author

**Mahesh Suresh Chaudhari**  
GitHub: [@Sonic-0007](https://github.com/Sonic-0007)
