# Gemini API Setup Guide

## How to Set Up Gemini API for the Chatbot

1. **Get Your Gemini API Key:**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy your API key

2. **Create .env File:**
   - Navigate to the `backend` folder
   - Copy the `.env.example` file and rename it to `.env`:
     ```bash
     cd backend
     copy .env.example .env
     ```
   - Or create a new `.env` file manually

3. **Add Your API Key to .env:**
   - Open the `.env` file
   - Replace `your-gemini-api-key-here` with your actual API key:
     ```
     GEMINI_API_KEY=your-actual-api-key-here
     ```
   - Save the file

4. **Install Dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

5. **Run the Backend:**
   ```bash
   python app.py
   ```

6. **Verify Setup:**
   - The backend should start without warnings
   - If you see "⚠️ GEMINI_API_KEY not found in .env file", check your `.env` file
   - If you see "✅ Gemini AI initialized successfully", everything is working!

## Notes:
- Keep your API key secure and never commit it to version control
- The chatbot will only work if the GEMINI_API_KEY is set
- The API has rate limits, so excessive use may require a paid plan

