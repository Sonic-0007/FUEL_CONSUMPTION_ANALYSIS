# Setup Guide - Fuel Consumption Prediction System

## Prerequisites

1. **Python 3.8+** installed
2. **Node.js 16+** and npm installed
3. **MongoDB** installed and running (or MongoDB Atlas account)

## Backend Setup

### 1. Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```env
# Flask Configuration
SECRET_KEY=your-secret-key-change-this-in-production

# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/fuel_consumption_db
# For MongoDB Atlas (cloud), use:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/fuel_consumption_db

# Gemini AI Configuration (Optional - for chatbot feature)
GEMINI_API_KEY=your-gemini-api-key-here
```

### 3. Start MongoDB

**Local MongoDB:**
```bash
# Windows
mongod

# macOS/Linux
sudo systemctl start mongod
# or
mongod
```

**MongoDB Atlas (Cloud):**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get connection string and update `MONGO_URI` in `.env`

### 4. Run Backend Server

```bash
cd backend
python app.py
```

The server will start on `http://localhost:5000`

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## Features

### ✅ Implemented Features

1. **Animated Landing Page** - Beautiful landing page showcasing features
2. **User Authentication** - Signup and Login pages with animations
3. **MongoDB Integration** - User data stored in MongoDB
4. **Session Management** - Secure session handling with cookies
5. **Protected Routes** - Authentication middleware for protected endpoints
6. **Fuel Consumption Prediction** - ML model predictions
7. **AI Chatbot** - Gemini AI-powered chatbot

### 🔐 Authentication Endpoints

- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user info

### 📊 Database Collections

- **users** - User accounts (name, email, password hash)
- **sessions** - Active user sessions
- **predictions** - User prediction history (optional)

## Troubleshooting

### MongoDB Connection Issues

1. **Check if MongoDB is running:**
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl status mongod
   ```

2. **Verify connection string in `.env` file**

3. **Check MongoDB logs for errors**

### Backend Errors

- Make sure all dependencies are installed: `pip install -r requirements.txt`
- Check that model files exist in `model/` directory
- Verify `.env` file exists and has correct values

### Frontend Errors

- Clear browser cache and cookies
- Make sure backend is running on port 5000
- Check browser console for CORS errors

## Production Deployment

### Security Considerations

1. **Change SECRET_KEY** to a strong random string
2. **Enable HTTPS** and set `secure=True` for cookies
3. **Use environment variables** for all sensitive data
4. **Enable MongoDB authentication** in production
5. **Use MongoDB Atlas** or secure MongoDB instance

### Environment Variables for Production

```env
SECRET_KEY=<strong-random-secret-key>
MONGO_URI=<production-mongodb-uri>
GEMINI_API_KEY=<your-api-key>
FLASK_ENV=production
```

## Project Structure

```
FUEL_CONSUMPTION_ANALYSIS/
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── config.py              # Configuration
│   ├── requirements.txt       # Python dependencies
│   ├── .env                   # Environment variables
│   ├── auth/                  # Authentication module
│   │   ├── user_service.py    # User management
│   │   └── session_manager.py # Session handling
│   └── database/              # Database module
│       └── connection.py      # MongoDB connection
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── SignupPage.jsx
│   │   └── components/
│   └── package.json
└── model/                      # ML model files
```

## Support

For issues or questions, check:
1. MongoDB is running and accessible
2. All environment variables are set correctly
3. Dependencies are installed
4. Ports 5000 (backend) and 5173 (frontend) are available

