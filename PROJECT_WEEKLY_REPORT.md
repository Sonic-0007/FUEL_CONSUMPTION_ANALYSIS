# G H Raisoni College of Engineering and Management, Jalgaon
## Department of CSE (Artificial Intelligence and Machine Learning)
## PROJECT WEEKLY REPORT

---

### **Project Details**
- **Project Name:** Fuel Consumption Analysis: An Intelligent Machine Learning and Generative AI Assistant for Vehicle Fuel Efficiency and Emissions Prediction
- **Technology Stack:** Python, Flask, Scikit-Learn, React.js (Vite), Tailwind CSS, MongoDB, Google Gemini API
- **Academic Year / Semester:** 2026 – 2027

---

## WEEK 1
**Work done during week 1: From Date: 31/08/2026 To Date: 06/09/2026**

1. Studied the problem of rising vehicle fuel costs and greenhouse gas emissions; formulated the problem statement and objectives for predicting vehicle fuel consumption (L/100 km, MPG) and CO2 emission ratings from vehicular specifications.
2. Conducted a comprehensive literature survey on automotive fuel efficiency modeling, regression algorithms (Linear Regression, Ridge, Decision Trees, Ensemble methods), and open automotive datasets (Natural Resources Canada Fuel Consumption dataset).
3. Performed Exploratory Data Analysis (EDA) on key automotive features including Engine Size, Cylinder count, Transmission variants, Vehicle Classes, and Fuel Types.
4. Formulated the software requirements specification (SRS) defining functional requirements (instant multi-metric prediction, form validation, user history tracking, AI automotive chatbot) and non-functional requirements (sub-second latency, security, responsive UI).
5. Carried out the feasibility study (technical feasibility with Python/React/MongoDB, operational, economic, and regulatory compliance) along with a risk analysis matrix.

**Group Members :**
1. Mahesh Chaudhari (Roll No: _____________)
2. ___________________________ (Roll No: _____________)
3. ___________________________ (Roll No: _____________)
4. ___________________________ (Roll No: _____________)

**Guide Name & Sign** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **HOD**  
Dr. Swati Patil

---

## WEEK 2
**Work done during week 2: From Date: 07/09/2026 To Date: 13/09/2026**

1. Designed the multi-tier system architecture: React (Vite) single-page frontend, Flask REST API backend, MongoDB NoSQL database, and Google Gemini Generative AI service.
2. Designed Level 0 and Level 1 Data Flow Diagrams (DFDs) illustrating input data flow, feature transformation pipeline, inference engine, and history storage.
3. Created UML diagrams: Use Case diagram (guest, authenticated user, admin), Activity diagram, Sequence diagram for prediction requests and AI chat queries.
4. Designed MongoDB document schemas for User management (authentication, profiles, hashed credentials) and Prediction History (inputs, predicted consumption, ratings, timestamps).
5. Finalised hardware and software specifications, development tools, and package dependencies (Node.js 18+, Python 3.10+, Scikit-Learn, Vite, Tailwind CSS).

**Group Members :**
1. Mahesh Chaudhari (Roll No: _____________)
2. ___________________________ (Roll No: _____________)
3. ___________________________ (Roll No: _____________)
4. ___________________________ (Roll No: _____________)

**Guide Name & Sign** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **HOD**  
Dr. Swati Patil

---

## WEEK 3
**Work done during week 3: From Date: 14/09/2026 To Date: 20/09/2026**

1. Implemented data preprocessing pipeline in Python: handled missing values, imputed missing CO2 ratings based on consumption ranges, and standardized transmission codes.
2. Applied outlier detection and removal using the Interquartile Range (IQR 1.5x rule) to eliminate anomalies in engine displacement and consumption records.
3. Engineered feature encoding pipelines: Ordinal encoding for 14 Vehicle Classes and 5 Transmission types (AV, AM, M, AS, A), and One-Hot encoding for 4 Fuel Types (Diesel, Ethanol, Regular Gasoline, Premium Gasoline).
4. Implemented feature normalization using `StandardScaler` across 9 model features and serialized the transformer to `scaled_data.sav`.
5. Built and trained the Linear Regression model (`train_model.py`) using a 75/25 train-test split (random_state=51), validated regression metrics (R² score, MSE), and exported `trained_model_lr.sav`.

**Group Members :**
1. Mahesh Chaudhari (Roll No: _____________)
2. ___________________________ (Roll No: _____________)
3. ___________________________ (Roll No: _____________)
4. ___________________________ (Roll No: _____________)

**Guide Name & Sign** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **HOD**  
Dr. Swati Patil

---

## WEEK 4
**Work done during week 4: From Date: 21/09/2026 To Date: 27/09/2026**

1. Built the Flask REST API backend (`backend/app.py`) with cross-origin resource sharing (Flask-CORS) and configuration loaders.
2. Implemented the prediction inference engine (`model/predictor.py`) supporting automatic unit conversions (L/100km to MPG US) and efficiency classification (Excellent, Good, Average, Poor).
3. Developed API endpoints: `/api/predict` for model inference, `/api/options` for dynamic vehicle parameters dropdown, and `/api/health` for service monitoring.
4. Integrated Google Generative AI (Gemini 2.5 Flash model) via `/api/chat` for answering automotive queries, fuel-saving driving habits, and maintenance advice.
5. Implemented specialized prompt engineering with automotive guardrails to ensure domain relevance and prevent hallucinations in chatbot responses.

**Group Members :**
1. Mahesh Chaudhari (Roll No: _____________)
2. ___________________________ (Roll No: _____________)
3. ___________________________ (Roll No: _____________)
4. ___________________________ (Roll No: _____________)

**Guide Name & Sign** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **HOD**  
Dr. Swati Patil

---

## WEEK 5
**Work done during week 5: From Date: 28/09/2026 To Date: 04/10/2026**

1. Initialized the frontend application using React 18 and Vite with a sleek modern dark-theme UI configured with Tailwind CSS and Shadcn/ui components.
2. Built the interactive prediction form (`FuelConsumptionForm.jsx`) utilizing React Hook Form with Zod schema validation for strict constraint checking.
3. Created interactive form input controls including sliders for Engine Size (1.0–8.0L), Cylinders (1–16), CO2 Rating (1–10), and dropdown selectors for Vehicle Class, Transmission, and Fuel Type.
4. Developed the dynamic prediction results card with animated fuel consumption gauges, MPG progress meters, CO2 emission calculations, and personalized fuel-saving recommendations.
5. Implemented the dedicated AI automotive chatbot page (`ChatbotPage.jsx`) featuring animated typing indicators, Markdown rendering, auto-scrolling message streams, and error recovery.

**Group Members :**
1. Mahesh Chaudhari (Roll No: _____________)
2. ___________________________ (Roll No: _____________)
3. ___________________________ (Roll No: _____________)
4. ___________________________ (Roll No: _____________)

**Guide Name & Sign** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **HOD**  
Dr. Swati Patil

---

## WEEK 6
**Work done during week 6: From Date: 05/10/2026 To Date: 11/10/2026**

1. Built user authentication services (`auth/user_service.py`, `auth/session_manager.py`) with secure password hashing (`werkzeug.security`), session tokens, and protected routes.
2. Developed user registration (`SignupPage.jsx`), login (`LoginPage.jsx`), and profile management (`ProfilePage.jsx`) with localStorage and HTTP-only cookie support.
3. Connected MongoDB database (`database/connection.py`) with automated reconnection handling and collection management for users and prediction records.
4. Created the user prediction history dashboard (`HistoryPage.jsx`) displaying complete chronological logs with timestamps, vehicle configurations, and emission metrics.
5. Implemented real-time statistical aggregation cards in the history page showing total predictions, average fuel economy, mean CO2 emissions, and top vehicle classes.

**Group Members :**
1. Mahesh Chaudhari (Roll No: _____________)
2. ___________________________ (Roll No: _____________)
3. ___________________________ (Roll No: _____________)
4. ___________________________ (Roll No: _____________)

**Guide Name & Sign** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **HOD**  
Dr. Swati Patil

---

## WEEK 7
**Work done during week 7: From Date: 12/10/2026 To Date: 18/10/2026**

1. Executed comprehensive black-box test suite (TC1 to TC15): boundary value validation for engine displacement, out-of-range ratings, unauthorized route protection, and duplicate email prevention.
2. Conducted automated API verification using `test_app.py` validating `/api/predict`, `/api/health`, `/api/options`, and Gemini chatbot endpoints under simulated client payloads.
3. Tested cross-browser compatibility and responsive layout on mobile, tablet, and desktop viewports with animated custom cursor and Framer Motion effects.
4. Resolved bugs identified during integration testing: fixed feature scaling order mismatch, tuned CORS origin regex patterns, and added MongoDB fallback for offline execution.
5. Created automated development startup scripts (`start_backend.bat`, `start_frontend.bat`) and compiled complete system documentation (`PAGES_DOCUMENTATION.md`, `HOW_TO_RUN.md`).

**Group Members :**
1. Mahesh Chaudhari (Roll No: _____________)
2. ___________________________ (Roll No: _____________)
3. ___________________________ (Roll No: _____________)
4. ___________________________ (Roll No: _____________)

**Guide Name & Sign** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **HOD**  
Dr. Swati Patil

---

## WEEK 8
**Work done during week 8: From Date: 19/10/2026 To Date: 25/10/2026**

1. Conducted final code review and project audit with the project guide; incorporated feedback on metric presentation and form input limits.
2. Prepared project presentation slide deck detailing the regression methodology, system architecture diagrams, database schema, and live demo steps.
3. Completed end-to-end deployment verification: tested simultaneous backend inference requests, database indexing, and Gemini API rate-limiting handling.
4. Compiled and finalized the comprehensive Project Report and Weekly Logsheets according to university submission guidelines.
5. Successfully delivered the project presentation and conducted a live interactive demonstration showcasing fuel prediction, history analytics, and automotive AI chat.

**Group Members :**
1. Mahesh Chaudhari (Roll No: _____________)
2. ___________________________ (Roll No: _____________)
3. ___________________________ (Roll No: _____________)
4. ___________________________ (Roll No: _____________)

**Guide Name & Sign** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **HOD**  
Dr. Swati Patil
