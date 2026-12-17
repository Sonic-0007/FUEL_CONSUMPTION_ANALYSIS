# Pages Documentation - Fuel Consumption Analysis Project

This document provides comprehensive information about all pages in the Fuel Consumption Prediction web application.

---

## 📄 Table of Contents

1. [Landing Page](#1-landing-page)
2. [Login Page](#2-login-page)
3. [Signup Page](#3-signup-page)
4. [Home Page](#4-home-page)
5. [Profile Page](#5-profile-page)
6. [History Page](#6-history-page)
7. [Chatbot Page](#7-chatbot-page)
8. [About Us Page](#8-about-us-page)

---

## 1. Landing Page

**Route:** `/` (Default Route)

**File:** `frontend/src/pages/LandingPage.jsx`

**Purpose:** 
The landing page serves as the entry point of the application, showcasing the website's features and encouraging users to sign up or log in.

**Key Features:**
- **Hero Section**: Eye-catching introduction with animated title and call-to-action buttons
- **Features Section**: Displays 6 key features with icons:
  - AI-Powered Predictions
  - Instant Results
  - Detailed Analytics
  - AI Chatbot Assistant
  - Secure & Reliable
  - Save Money & Environment
- **Animated Background**: Meteor falling animation with red/orange colors
- **Smooth Animations**: Framer Motion animations throughout
- **Navigation**: Links to Login and Signup pages

**Components Used:**
- Framer Motion for animations
- Lucide React icons
- React Router for navigation

**User Flow:**
- New users → Click "Get Started" → Redirects to `/login`
- Existing users → Click "Login" → Redirects to `/login`
- Demo users → Click "Try Demo" → Redirects to `/login`

**Authentication:** Not required (Public page)

---

## 2. Login Page

**Route:** `/login`

**File:** `frontend/src/pages/LoginPage.jsx`

**Purpose:** 
Allows registered users to authenticate and access the application.

**Key Features:**
- **Login Form**: Email and password input fields
- **Form Validation**: Client-side validation with error messages
- **Loading State**: Shows loading spinner during authentication
- **Error Handling**: User-friendly error messages
- **Animated Background**: Sparkle particles animation
- **Navigation Links**: 
  - Link to Signup page for new users
  - Link back to Landing page
- **Session Management**: Stores user data in localStorage after successful login

**Form Fields:**
- Email (required)
- Password (required)

**API Endpoint:** `POST /api/auth/login`

**Success Behavior:**
- Stores user data in localStorage
- Redirects to `/home` page
- Sets session cookie (HttpOnly, SameSite)

**Error Handling:**
- Invalid credentials
- Network errors
- Server errors

**Authentication:** Not required (Public page)

---

## 3. Signup Page

**Route:** `/signup`

**File:** `frontend/src/pages/SignupPage.jsx`

**Purpose:** 
Allows new users to create an account and register for the application.

**Key Features:**
- **Registration Form**: Name, email, password, and confirm password fields
- **Form Validation**: 
  - Password must be at least 6 characters
  - Passwords must match
  - Email format validation
- **Loading State**: Shows loading spinner during registration
- **Error Handling**: User-friendly error messages
- **Animated Background**: Sparkle particles animation
- **Navigation Links**: 
  - Link to Login page for existing users
  - Link back to Landing page

**Form Fields:**
- Name (required)
- Email (required, must be valid email format)
- Password (required, minimum 6 characters)
- Confirm Password (required, must match password)

**API Endpoint:** `POST /api/auth/signup`

**Success Behavior:**
- Stores user data in localStorage
- Redirects to `/home` page
- Creates user account in MongoDB
- Sets session cookie

**Error Handling:**
- Duplicate email addresses
- Weak passwords
- Network errors
- Server errors

**Authentication:** Not required (Public page)

---

## 4. Home Page

**Route:** `/home`

**File:** `frontend/src/pages/HomePage.jsx`

**Purpose:** 
The main application page where users can make fuel consumption predictions and view results.

**Key Features:**
- **Header Component**: Navigation bar with user info and links
- **Hero Section**: Introduction to the fuel consumption prediction feature
- **Fuel Consumption Form**: Main prediction form with fields:
  - Vehicle Class (dropdown)
  - Engine Size (slider: 1.0 - 8.0)
  - Cylinders (slider: 1 - 16)
  - Transmission (dropdown: AV, AM, M, AS, A)
  - CO2 Rating (slider: 1 - 10)
  - Fuel Type (dropdown: Diesel, Ethanol, Regular Gasoline, Premium Gasoline)
- **Prediction Results**: Displays prediction results with:
  - Fuel Consumption (L/100km)
  - CO2 Emissions (g/km)
  - MPG conversion
  - Efficiency rating
- **Reviews Section**: User testimonials and reviews
- **Footer Component**: Site footer with links and information

**Components Used:**
- Header
- Hero
- FuelConsumptionForm
- Reviews
- Footer

**API Endpoints:**
- `GET /api/options` - Fetch form dropdown options
- `POST /api/predict` - Submit prediction request (saves to history if authenticated)

**Authentication:** Required (Protected route)

**User Flow:**
1. User fills out the form
2. Submits prediction
3. Results displayed immediately
4. Prediction saved to history (if logged in)

---

## 5. Profile Page

**Route:** `/profile`

**File:** `frontend/src/pages/ProfilePage.jsx`

**Purpose:** 
Displays user profile information and allows users to edit their profile details.

**Key Features:**
- **User Information Display**: 
  - Name
  - Email
  - Account creation date
- **Edit Profile Functionality**: 
  - Edit name and email
  - Save changes
  - Cancel editing
- **Logout Button**: Logs out user and clears session
- **Navigation**: Link back to home page
- **Loading States**: Shows loading during data fetch and update
- **Error Handling**: User-friendly error messages

**Components Used:**
- Header
- Footer

**API Endpoints:**
- `GET /api/auth/me` - Fetch current user information
- `PUT /api/auth/update` - Update user profile

**Authentication:** Required (Protected route)

**Edit Profile Flow:**
1. Click "Edit Profile" button
2. Form fields become editable
3. Make changes
4. Click "Save Changes"
5. Profile updated in database
6. LocalStorage updated

**Logout Flow:**
1. Click "Logout" button
2. Session cleared on server
3. LocalStorage cleared
4. Redirects to `/login`

---

## 6. History Page

**Route:** `/history`

**File:** `frontend/src/pages/HistoryPage.jsx`

**Purpose:** 
Displays a comprehensive history of all fuel consumption predictions made by the user.

**Key Features:**
- **Prediction History Table**: Displays all past predictions in a table format
- **Table Columns**:
  - Date & Time
  - Vehicle Class
  - Engine Size
  - Cylinders
  - Transmission
  - Fuel Type
  - CO2 Rating
  - Predicted Consumption (L/100km)
  - CO2 Emissions (g/km)
- **Summary Statistics**: 
  - Total Predictions
  - Average Fuel Consumption
  - Average CO2 Emissions
  - Most Used Vehicle Class
  - Most Used Fuel Type
- **Empty State**: Message when no predictions exist
- **Loading State**: Shows loading spinner while fetching data
- **Error Handling**: User-friendly error messages

**Components Used:**
- Header
- Footer

**API Endpoint:** `GET /api/predictions/history`

**Authentication:** Required (Protected route)

**Data Display:**
- Predictions sorted by date (newest first)
- Formatted dates and times
- Color-coded statistics cards
- Responsive table design

**User Flow:**
1. Navigate to History page
2. View all past predictions
3. Review summary statistics
4. Navigate back to home or profile

---

## 7. Chatbot Page

**Route:** `/chatbot`

**File:** `frontend/src/pages/ChatbotPage.jsx`

**Purpose:** 
Provides an AI-powered chatbot interface for users to get advice on fuel efficiency, vehicle maintenance, and eco-friendly driving.

**Key Features:**
- **AI Chatbot Interface**: Interactive chat interface
- **Message History**: Displays conversation history
- **Typing Indicator**: Shows when AI is responding
- **Message Animations**: Smooth slide-in animations for messages
- **Input Area**: Text input with send button
- **AI Integration**: Uses Google Generative AI (Gemini) for responses

**Components Used:**
- Header
- Chatbot (main component)
- Footer

**API Endpoint:** `POST /api/chatbot` (with message in request body)

**Authentication:** Required (Protected route)

**Chatbot Features:**
- Context-aware responses
- Fuel efficiency advice
- Vehicle maintenance tips
- Eco-friendly driving suggestions
- General questions about fuel consumption

**User Flow:**
1. Navigate to Chatbot page
2. Type a question or message
3. Send message
4. Receive AI-generated response
5. Continue conversation

---

## 8. About Us Page

**Route:** `/about`

**File:** `frontend/src/pages/AboutUsPage.jsx`

**Purpose:** 
Provides information about the project, team, mission, and technology stack.

**Key Features:**
- **About Section**: Project description and mission
- **Technology Stack**: Information about technologies used
- **Team Information**: Details about the development team
- **Project Goals**: Objectives and vision
- **Framer Motion Animations**: Smooth page transitions and animations

**Components Used:**
- Header
- AboutUs (main component)
- Footer

**Authentication:** Not required (Public page)

**Content Sections:**
- Introduction to the project
- Mission statement
- Technology overview
- Team members
- Project achievements

---

## 🔐 Authentication & Route Protection

### Public Routes (No Authentication Required):
- `/` - Landing Page
- `/login` - Login Page
- `/signup` - Signup Page
- `/about` - About Us Page

### Protected Routes (Authentication Required):
- `/home` - Home Page
- `/profile` - Profile Page
- `/history` - History Page
- `/chatbot` - Chatbot Page

### Authentication Flow:
1. User visits protected route
2. System checks for session cookie
3. If no session → Redirect to `/login`
4. If session valid → Allow access
5. Session stored in MongoDB with HttpOnly cookies

---

## 🎨 Design & Animations

### Animation Library:
- **Framer Motion**: Used throughout all pages for smooth animations

### Animation Types:
- Page transitions
- Scroll-triggered animations
- Hover effects
- Staggered animations
- Entrance animations
- Loading states

### Styling:
- **Tailwind CSS**: Utility-first CSS framework
- Dark theme by default
- Responsive design (mobile, tablet, desktop)
- Gradient backgrounds
- Modern UI components

---

## 📱 Responsive Design

All pages are fully responsive and optimized for:
- **Mobile Devices** (320px - 768px)
- **Tablets** (768px - 1024px)
- **Desktop** (1024px+)

---

## 🔄 Navigation Flow

```
Landing Page (/)
    ↓
[Login] → Login Page → Home Page
    ↓
[Signup] → Signup Page → Home Page
    ↓
Home Page (/home)
    ├─→ Profile Page (/profile)
    ├─→ History Page (/history)
    ├─→ Chatbot Page (/chatbot)
    └─→ About Us Page (/about)
```

---

## 🛠️ Technical Stack

### Frontend:
- React 18
- React Router DOM (v6)
- Framer Motion
- Tailwind CSS
- Axios
- Zod (form validation)
- React Hook Form

### Backend:
- Flask (Python)
- MongoDB
- Bcrypt (password hashing)
- Flask-CORS
- Python-dotenv

### AI Integration:
- Google Generative AI (Gemini)

---

## 📝 Notes

1. All pages use consistent Header and Footer components
2. Meteor background animation appears on all pages
3. Animated cursor effect is active throughout the application
4. Session management uses HttpOnly cookies for security
5. User data is stored in localStorage for quick access
6. All API calls include `withCredentials: true` for session cookies
7. Error messages are user-friendly and non-technical
8. Loading states provide feedback during async operations

---

## 🚀 Future Enhancements

Potential improvements for each page:
- **Landing Page**: Add video demo, testimonials carousel
- **Login/Signup**: Add social login options, password strength meter
- **Home Page**: Add prediction comparison, export results
- **Profile Page**: Add profile picture upload, preferences
- **History Page**: Add filtering, sorting, export to CSV
- **Chatbot Page**: Add voice input, conversation history save
- **About Us Page**: Add team photos, project timeline

---

**Last Updated:** Current Date
**Version:** 1.0.0


