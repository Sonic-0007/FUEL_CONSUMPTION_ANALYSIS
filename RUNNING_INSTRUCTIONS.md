# 📘 Complete Running Instructions

## 🎯 Overview

This application consists of **3 main components**:
1. **Model** - Machine learning model for predictions (in `model/` folder)
2. **Backend** - Flask API server (in `backend/` folder)  
3. **Frontend** - React web application (in `frontend/` folder)

You need to run **both backend and frontend** simultaneously for the application to work.

---

## 📋 Prerequisites Check

Before starting, verify you have:

```bash
# Check Python (need 3.8+)
python --version

# Check Node.js (need 16+)
node --version

# Check npm (comes with Node.js)
npm --version
```

If any are missing, install them first.

---

## 🔧 Installation Steps

### **PART 1: Backend Setup**

1. **Open Terminal/Command Prompt**

2. **Navigate to backend folder:**
   ```bash
   cd "E:\fuel consumption\FUEL_CONSUMPTION_ANALYSIS\backend"
   ```

3. **Install Python packages:**
   ```bash
   pip install -r requirements.txt
   ```
   
   This installs: Flask, Flask-CORS, NumPy, Pandas, scikit-learn

4. **Verify model files exist:**
   - Check that `../model/trained_model_lr.sav` exists
   - Check that `../model/scaled_data.sav` exists

---

### **PART 2: Frontend Setup**

1. **Open a NEW Terminal/Command Prompt** (keep first one open)

2. **Navigate to frontend folder:**
   ```bash
   cd "E:\fuel consumption\FUEL_CONSUMPTION_ANALYSIS\frontend"
   ```

3. **Install Node.js packages:**
   ```bash
   npm install
   ```
   
   This may take 2-5 minutes. It installs: React, React Hook Form, Zod, Tailwind CSS, Axios, Vite, etc.

---

## 🚀 Running the Application

### **STEP 1: Start Backend Server**

1. In your **first terminal** (backend folder):
   ```bash
   cd "E:\fuel consumption\FUEL_CONSUMPTION_ANALYSIS\backend"
   python app.py
   ```

2. You should see:
   ```
   ✅ Model loaded successfully from: ...\model\trained_model_lr.sav
   ✅ Scaler loaded successfully from: ...\model\scaled_data.sav
   ✅ Fuel Consumption Predictor initialized successfully
   * Running on http://0.0.0.0:5000
   ```

3. **✅ Backend is running!** Keep this terminal open.

---

### **STEP 2: Start Frontend Server**

1. In your **second terminal** (frontend folder):
   ```bash
   cd "E:\fuel consumption\FUEL_CONSUMPTION_ANALYSIS\frontend"
   npm run dev
   ```

2. You should see:
   ```
   VITE v5.x.x  ready in xxx ms

   ➜  Local:   http://localhost:3000/
   ```

3. **✅ Frontend is running!** Keep this terminal open.

---

### **STEP 3: Open Application**

1. Open your web browser
2. Go to: **http://localhost:3000**
3. You should see the Fuel Consumption Prediction form!

---

## 🧪 Testing the Application

### Test with Sample Data:

1. **Vehicle Class:** Compact
2. **Engine Size:** 2.4
3. **Cylinders:** 4
4. **Transmission:** AV
5. **CO2 Rating:** 6
6. **Fuel Type:** X - Regular Gasoline

Click **"🔍 Predict Fuel Consumption"**

Expected result: You should see a prediction around **11.33 L/100km**

---

## 📊 What Each Component Does

### **Model (`model/predictor.py`)**
- Loads the trained machine learning model
- Converts user inputs to model format
- Makes predictions
- **Status:** ✅ Already set up, no action needed

### **Backend (`backend/app.py`)**
- Provides REST API endpoints
- Receives form data from frontend
- Uses model to make predictions
- Returns results to frontend
- **Runs on:** Port 5000
- **Status:** ✅ You need to run this

### **Frontend (`frontend/`)**
- Beautiful web interface
- Form with validation
- Sends requests to backend
- Displays prediction results
- **Runs on:** Port 3000
- **Status:** ✅ You need to run this

---

## 🔍 Verification

### Check Backend:
Open browser and go to: **http://localhost:5000/api/health**

You should see:
```json
{
  "status": "healthy",
  "message": "API is running",
  "model_loaded": true,
  "scaler_loaded": true
}
```

### Check Frontend:
Open browser and go to: **http://localhost:3000**

You should see the form interface.

---

## ⚠️ Common Issues & Solutions

### Issue 1: "ModuleNotFoundError: No module named 'flask'"
**Solution:** Run `pip install -r requirements.txt` in backend folder

### Issue 2: "Cannot find module 'react'"
**Solution:** Run `npm install` in frontend folder

### Issue 3: "FileNotFoundError: trained_model_lr.sav"
**Solution:** Make sure model files are in `model/` folder

### Issue 4: Port already in use
**Backend (5000):** Change port in `backend/app.py` line 125
**Frontend (3000):** Vite will auto-use next available port

### Issue 5: CORS errors
**Solution:** Make sure backend is running and Flask-CORS is installed

---

## 📝 Important Notes

1. **Two Terminals Required:** 
   - Terminal 1: Backend (port 5000)
   - Terminal 2: Frontend (port 3000)

2. **Keep Both Running:** Both servers must stay running while using the app

3. **Model Files Location:** 
   - Must be in `model/` folder
   - Files: `trained_model_lr.sav` and `scaled_data.sav`

4. **First Time Setup:**
   - Backend: Install once with `pip install -r requirements.txt`
   - Frontend: Install once with `npm install`
   - After that, just run the servers

---

## 🎉 Success Checklist

- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Model files in `model/` folder
- [ ] Backend server running (port 5000)
- [ ] Frontend server running (port 3000)
- [ ] Browser can access http://localhost:3000
- [ ] Form loads correctly
- [ ] Prediction works

---

## 🆘 Still Having Issues?

1. Check terminal output for error messages
2. Verify all prerequisites are installed
3. Make sure both servers are running
4. Check that model files exist
5. Review the detailed `HOW_TO_RUN.md` file

---

**You're all set! Enjoy predicting fuel consumption! 🚗⛽**

