# 🚀 Latest Setup Guide - Fuel Consumption Prediction Application

Complete step-by-step commands to set up and run the Fuel Consumption Prediction project.

---

## 📋 Prerequisites Check

Before starting, verify you have all required software installed:

```bash
python --version
node --version
npm --version
```

**Required Versions:**
- Python: 3.8 or higher
- Node.js: 16 or higher
- npm: 8 or higher

---

## 🔧 Step 1: Navigate to Project Root

```bash
cd "e:\fuel consumption\FUEL_CONSUMPTION_ANALYSIS"
```

---

## 🔧 Step 2: Create Virtual Environment
   `
```bash
python -m venv venv
```

---

## 🔧 Step 3: Install Backend Dependencies

Navigate to backend folder and install dependencies:

```bash
cd backend
..\venv\Scripts\python -m pip install --upgrade pip
..\venv\Scripts\python -m pip install -r requirements.txt
```

**What gets installed:**
- Flask >= 2.3.0
- Flask-CORS >= 4.0.0
- NumPy >= 1.20.3
- Pandas >= 1.3.4
- scikit-learn >= 1.0.0
- PyMongo >= 4.6.0
- Google Generative AI >= 0.3.0
- Python-dotenv >= 1.0.0

---

## 🔧 Step 4: Verify Model Files

Make sure these files exist in the `model/` folder:

```bash
dir ..\model\*.sav
```

Expected output:
```
scaled_data.sav
trained_model_lr.sav
```

---

## 🔧 Step 5: Install Frontend Dependencies

Open a **NEW terminal/PowerShell** and run:

```bash
cd "e:\fuel consumption\FUEL_CONSUMPTION_ANALYSIS\frontend"
npm install
```

**What gets installed:**
- React 18.2.0
- Vite (build tool)
- Tailwind CSS
- Axios (HTTP client)
- React Router
- React Hook Form
- And other UI dependencies

---

## 🚀 Step 6: Start Backend Server

In your **first terminal** (where you're in backend folder), run:

```bash
..\venv\Scripts\python app.py
```

**Expected Output:**
```
✅ Model loaded successfully
✅ Fuel Consumption Predictor initialized successfully
* Running on http://127.0.0.1:5000
Press CTRL+C to quit
```

**Backend will be available at:**
- http://localhost:5000
- Health check: http://localhost:5000/api/health

---

## 🚀 Step 7: Start Frontend Server

In your **second terminal** (where you're in frontend folder), run:

```bash
npm run dev
```

**Expected Output:**
```
VITE v5.x.x ready in xxxx ms
➜ Local: http://localhost:3000/
Press h + enter to show help
```

**Frontend will be available at:**
- http://localhost:3000

---

## 🌐 Step 8: Access the Application

Open your browser and go to:

```
http://localhost:3000
```

---

## ✅ Verification Checklist

To verify everything is working:

1. **Backend Health Check:**
   ```bash
   Invoke-WebRequest http://localhost:5000/api/health
   ```
   Should return:
   ```json
   {
     "message": "API is running",
     "model_loaded": true,
     "scaler_loaded": true,
     "status": "healthy"
   }
   ```

2. **Frontend Loading:**
   - Open http://localhost:3000 in your browser
   - Page should load without errors

3. **Both Terminals Should Show:**
   - Backend: Flask development server running
   - Frontend: Vite development server running

---

## ⚠️ Important Notes

### MongoDB Connection Warning
If you see this warning:
```
❌ MongoDB connection error: The DNS query name does not exist
```

**This is normal!** MongoDB is optional. To enable it:
1. Create a `.env` file in the backend folder (already exists)
2. Add valid `MONGO_URI`:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/fuel_consumption_db
   ```
3. Restart the backend server

### scikit-learn Version Warning
If you see:
```
InconsistentVersionWarning: Trying to unpickle estimator LinearRegression from version 1.7.2 when using version 1.8.0
```

**This is safe to ignore.** The model still works correctly. To fix it, retrain the model with the current scikit-learn version.

### Google Generative AI Deprecation
If you see:
```
FutureWarning: All support for the `google.generativeai` package has ended
```

**This is a deprecation notice.** The package still works but will be replaced in future versions.

---

## 🛑 Stopping the Application

To stop the servers:

1. **Backend terminal:** Press `CTRL+C`
2. **Frontend terminal:** Press `CTRL+C`

---

## 📁 Project Structure

```
FUEL_CONSUMPTION_ANALYSIS/
├── venv/                          # Python virtual environment
├── backend/
│   ├── app.py                     # Flask main application
│   ├── requirements.txt           # Python dependencies
│   ├── .env                       # Configuration (MongoDB, API keys)
│   ├── auth/                      # Authentication modules
│   ├── database/                  # Database connection
│   └── config.py                  # Configuration settings
├── frontend/
│   ├── package.json               # Node dependencies
│   ├── vite.config.js             # Vite configuration
│   ├── src/
│   │   ├── App.jsx                # Main React app
│   │   ├── pages/                 # Page components
│   │   ├── components/            # Reusable components
│   │   └── lib/                   # Utilities
│   └── index.html                 # HTML entry point
├── model/
│   ├── trained_model_lr.sav       # Trained ML model
│   ├── scaled_data.sav            # Feature scaler
│   └── predictor.py               # Model predictor class
├── data/
│   └── final_data.csv             # Dataset
└── LATESTSETUP.md                 # This file
```

---

## 🔑 Environment Variables

The backend uses a `.env` file for configuration:

```env
# Gemini AI (for chatbot)
GEMINI_API_KEY=your_api_key

# Flask
SECRET_KEY=your_secret_key

# MongoDB (optional)
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database
```

---

## 🎯 Quick Command Summary

**All commands at once (copy-paste):**

```powershell
# 1. Go to project root
cd "e:\fuel consumption\FUEL_CONSUMPTION_ANALYSIS"

# 2. Create venv
python -m venv venv

# 3. Install backend deps
cd backend
..\venv\Scripts\python -m pip install --upgrade pip
..\venv\Scripts\python -m pip install -r requirements.txt

# 4. Start backend (Terminal 1)
..\venv\Scripts\python app.py

# 5. In new terminal - Install frontend deps (Terminal 2)
cd "e:\fuel consumption\FUEL_CONSUMPTION_ANALYSIS\frontend"
npm install

# 6. Start frontend (Terminal 2)
npm run dev

# 7. Open browser
# http://localhost:3000
```

---

## 🐛 Troubleshooting

### Issue: "venv\Scripts\python: The term is not recognized"
**Solution:** Make sure you're in the project root directory

### Issue: "npm: The term is not recognized"
**Solution:** Restart PowerShell or install Node.js again

### Issue: "Port 3000 already in use"
**Solution:** The frontend will automatically use a higher port (3001, 3002, etc.)

### Issue: Backend returns 500 error
**Solution:** 
1. Check `.env` file configuration
2. Verify model files exist: `e:\fuel consumption\FUEL_CONSUMPTION_ANALYSIS\model\*.sav`
3. Restart backend server

### Issue: Frontend can't connect to backend
**Solution:**
1. Make sure backend is running on `http://localhost:5000`
2. Check browser console for CORS errors
3. Verify both are running before accessing

---

## ✨ Success Indicators

You'll know everything is working when:

- ✅ Backend terminal shows: `Running on http://127.0.0.1:5000`
- ✅ Frontend terminal shows: `Local: http://localhost:3000/`
- ✅ Browser loads http://localhost:3000 without errors
- ✅ Backend health endpoint returns `"status": "healthy"`
- ✅ Both servers are accepting requests

---

**Last Updated:** April 23, 2026

For issues or questions, check the logs in the respective server terminals.
