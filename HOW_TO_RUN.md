# 🚀 How to Run the Fuel Consumption Prediction Application

This guide will walk you through running the complete application step by step.

## 📋 Prerequisites

Before starting, make sure you have:
- **Python 3.8 or higher** installed
- **Node.js 16 or higher** installed
- **npm** (comes with Node.js) installed

To check if you have them installed:
```bash
python --version
node --version
npm --version
```

---

## 📁 Project Structure

```
FUEL_CONSUMPTION_ANALYSIS/
├── model/                    # Model files and predictor code
│   ├── trained_model_lr.sav  # Trained ML model
│   ├── scaled_data.sav       # Scaler object
│   └── predictor.py          # Model predictor class
├── backend/                   # Flask API
│   ├── app.py               # Main Flask application
│   └── requirements.txt     # Python dependencies
├── frontend/                 # React application
│   ├── src/                 # React source code
│   ├── package.json         # Node dependencies
│   └── vite.config.js       # Vite configuration
└── data/                     # Dataset
```

---

## 🔧 Step-by-Step Setup Instructions

### **STEP 1: Install Backend Dependencies (Python)**

1. Open a terminal/command prompt
2. Navigate to the project root:
   ```bash
   cd "E:\fuel consumption\FUEL_CONSUMPTION_ANALYSIS"
   ```

3. Navigate to the backend folder:
   ```bash
   cd backend
   ```

4. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   ```

5. Activate the virtual environment:
   - **Windows:**
     ```bash
     venv\Scripts\activate
     ```
   - **Linux/Mac:**
     ```bash
     source venv/bin/activate
     ```

6. Install Python packages:
   ```bash
   pip install -r requirements.txt
   ```

   This will install:
   - Flask
   - Flask-CORS
   - NumPy
   - Pandas
   - scikit-learn

7. Verify installation:
   ```bash
   python -c "import flask; print('Flask installed successfully')"
   ```

---

### **STEP 2: Verify Model Files**

Make sure the model files are in the `model/` folder:
- `model/trained_model_lr.sav` ✅
- `model/scaled_data.sav` ✅

If they're missing, the application won't work!

---

### **STEP 3: Test Backend (Optional but Recommended)**

1. While in the `backend` folder, test the model:
   ```bash
   python -c "import sys; sys.path.insert(0, '..'); from model.predictor import FuelConsumptionPredictor; p = FuelConsumptionPredictor('..\\model'); print('✅ Model loaded!')"
   ```

2. If you see "✅ Model loaded!", the backend is ready!

---

### **STEP 4: Install Frontend Dependencies (Node.js)**

1. Open a **NEW** terminal/command prompt (keep the backend terminal open)
2. Navigate to the project root:
   ```bash
   cd "E:\fuel consumption\FUEL_CONSUMPTION_ANALYSIS"
   ```

3. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

4. Install Node.js packages:
   ```bash
   npm install
   ```

   This will install:
   - React
   - React Hook Form
   - Zod
   - Tailwind CSS
   - Axios
   - Vite
   - And other dependencies

5. Wait for installation to complete (this may take a few minutes)

---

### **STEP 5: Start the Backend Server**

1. Go back to your **first terminal** (where you installed backend dependencies)
2. Make sure you're in the `backend` folder:
   ```bash
   cd backend
   ```

3. If you created a virtual environment, activate it:
   - **Windows:**
     ```bash
     venv\Scripts\activate
     ```
   - **Linux/Mac:**
     ```bash
     source venv/bin/activate
     ```

4. Start the Flask server:
   ```bash
   python app.py
   ```

5. You should see output like:
   ```
   ✅ Model loaded successfully from: ...\model\trained_model_lr.sav
   ✅ Scaler loaded successfully from: ...\model\scaled_data.sav
   ✅ Fuel Consumption Predictor initialized successfully
   * Running on http://0.0.0.0:5000
   ```

6. **Keep this terminal open!** The backend must stay running.

---

### **STEP 6: Start the Frontend Server**

1. Go to your **second terminal** (where you installed frontend dependencies)
2. Make sure you're in the `frontend` folder:
   ```bash
   cd frontend
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. You should see output like:
   ```
   VITE v5.x.x  ready in xxx ms

   ➜  Local:   http://localhost:3000/
   ➜  Network: use --host to expose
   ```

5. **Keep this terminal open too!** The frontend must stay running.

---

### **STEP 7: Open the Application**

1. Open your web browser
2. Navigate to: **http://localhost:3000**
3. You should see the Fuel Consumption Prediction form!

---

## 🎯 Quick Start (Using Batch Files - Windows Only)

If you're on Windows, you can use the provided batch files:

1. **Start Backend:**
   - Double-click `start_backend.bat`
   - Or run: `start_backend.bat` in terminal

2. **Start Frontend:**
   - Double-click `start_frontend.bat`
   - Or run: `start_frontend.bat` in terminal

**Note:** Make sure dependencies are installed first!

---

## ✅ Verification Checklist

Before using the application, verify:

- [ ] Python dependencies installed (`pip list` shows flask, numpy, etc.)
- [ ] Node dependencies installed (`npm list` shows react, etc.)
- [ ] Model files exist in `model/` folder
- [ ] Backend server is running on port 5000
- [ ] Frontend server is running on port 3000
- [ ] Browser can access http://localhost:3000

---

## 🧪 Test the Application

1. Fill out the form with these test values:
   - **Vehicle Class:** Compact
   - **Engine Size:** 2.4
   - **Cylinders:** 4
   - **Transmission:** AV
   - **CO2 Rating:** 6
   - **Fuel Type:** X - Regular Gasoline

2. Click "🔍 Predict Fuel Consumption"

3. You should see a prediction result with:
   - Fuel consumption in L/100km
   - MPG conversion
   - Efficiency rating
   - CO2 emissions estimate

---

## 🐛 Troubleshooting

### **Backend Issues:**

**Problem:** `ModuleNotFoundError: No module named 'flask'`
- **Solution:** Install dependencies: `pip install -r requirements.txt`

**Problem:** `FileNotFoundError: trained_model_lr.sav`
- **Solution:** Make sure model files are in `model/` folder

**Problem:** Port 5000 already in use
- **Solution:** Change port in `backend/app.py` (line 125) to another port (e.g., 5001)

### **Frontend Issues:**

**Problem:** `npm: command not found`
- **Solution:** Install Node.js from https://nodejs.org/

**Problem:** `Cannot find module 'react'`
- **Solution:** Run `npm install` in the `frontend/` folder

**Problem:** Port 3000 already in use
- **Solution:** Vite will automatically use the next available port

**Problem:** CORS errors in browser console
- **Solution:** Make sure backend is running and Flask-CORS is installed

### **Model Issues:**

**Problem:** Version warnings about scikit-learn
- **Solution:** These are just warnings, the model will still work. For best compatibility, you can install scikit-learn 1.0.2: `pip install scikit-learn==1.0.2`

---

## 📝 Important Notes

1. **Two Terminals Required:** You need to keep both backend and frontend servers running simultaneously
2. **Model Files:** The model files (`trained_model_lr.sav` and `scaled_data.sav`) must be in the `model/` folder
3. **Ports:** 
   - Backend uses port **5000**
   - Frontend uses port **3000**
   - Make sure these ports are not blocked by firewall
4. **Virtual Environment:** Using a virtual environment is recommended to avoid package conflicts

---

## 🎉 Success!

If everything is working:
- ✅ Backend API is running
- ✅ Frontend is accessible
- ✅ Form loads correctly
- ✅ Predictions work

You're all set! Enjoy using the Fuel Consumption Prediction Application! 🚗

---

## 📞 Need Help?

If you encounter issues:
1. Check the terminal output for error messages
2. Verify all prerequisites are installed
3. Make sure both servers are running
4. Check that model files exist in the correct location

