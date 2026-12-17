"""
Script to generate the 8-Week Project Weekly Report PDF exactly matching the college sample.
"""
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import inch, mm
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, HRFlowable
)

def create_report_pdf(filename="PROJECT_WEEKLY_REPORT.pdf"):
    # Page setup: A4 with standard margins
    doc = SimpleDocTemplate(
        filename,
        pagesize=A4,
        leftMargin=20*mm,
        rightMargin=20*mm,
        topMargin=15*mm,
        bottomMargin=18*mm
    )

    styles = getSampleStyleSheet()

    # Custom styles matching Times New Roman in sample
    college_style = ParagraphStyle(
        'CollegeHeader',
        fontName='Times-Bold',
        fontSize=15.5,
        leading=19,
        alignment=1, # Center
        textColor=colors.black
    )

    dept_style = ParagraphStyle(
        'DeptHeader',
        fontName='Times-Bold',
        fontSize=12.5,
        leading=16,
        alignment=1,
        textColor=colors.black
    )

    report_title_style = ParagraphStyle(
        'ReportTitle',
        fontName='Times-Bold',
        fontSize=13,
        leading=17,
        alignment=1,
        textColor=colors.black
    )

    project_style = ParagraphStyle(
        'ProjectName',
        fontName='Times-Roman',
        fontSize=11.5,
        leading=15,
        textColor=colors.black
    )

    week_info_left = ParagraphStyle(
        'WeekLeft',
        fontName='Times-Bold',
        fontSize=11.5,
        leading=15,
        textColor=colors.black
    )

    week_info_right = ParagraphStyle(
        'WeekRight',
        fontName='Times-Bold',
        fontSize=11.5,
        leading=15,
        alignment=2, # Right
        textColor=colors.black
    )

    body_style = ParagraphStyle(
        'WorkItem',
        fontName='Times-Roman',
        fontSize=11.5,
        leading=16,
        alignment=4, # Justify
        textColor=colors.black
    )

    members_head_style = ParagraphStyle(
        'MembersHead',
        fontName='Times-Bold',
        fontSize=12,
        leading=16,
        textColor=colors.black
    )

    member_style = ParagraphStyle(
        'MemberItem',
        fontName='Times-Roman',
        fontSize=11.5,
        leading=16,
        textColor=colors.black
    )

    sig_title_left = ParagraphStyle(
        'SigLeft',
        fontName='Times-Bold',
        fontSize=12,
        leading=16,
        textColor=colors.black
    )

    sig_title_right = ParagraphStyle(
        'SigRight',
        fontName='Times-Bold',
        fontSize=12,
        leading=16,
        alignment=2,
        textColor=colors.black
    )

    guide_name_style = ParagraphStyle(
        'GuideName',
        fontName='Times-Roman',
        fontSize=11.5,
        leading=15,
        textColor=colors.black
    )

    logo_badge_style = ParagraphStyle(
        'LogoBadge',
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=10,
        alignment=2,
        textColor=colors.HexColor('#8b263e')
    )

    logo_sub_style = ParagraphStyle(
        'LogoSub',
        fontName='Helvetica',
        fontSize=5.5,
        leading=7,
        alignment=2,
        textColor=colors.HexColor('#555555')
    )

    weeks_data = [
        {
            "week": 1,
            "from_date": "31/08/2026",
            "to_date": "06/09/2026",
            "points": [
                "Studied the problem: consumer fuel expenses and greenhouse gas emissions are escalating due to lack of transparent vehicular consumption metrics; defined project objectives and scope.",
                "Literature survey of automotive fuel efficiency modeling, regression techniques (Linear Regression, Ridge, Polynomial, Random Forest), and vehicle consumption datasets.",
                "Performed Exploratory Data Analysis (EDA) on vehicular parameters: Engine Size, Cylinders, Transmission variants, Vehicle Classes, and Fuel Types.",
                "Wrote the functional requirements (real-time prediction, interactive UI, auth & history tracking, AI automotive chatbot) and non-functional requirements (sub-second latency, responsive design).",
                "Carried out the feasibility study (technical feasibility using Python Flask, Scikit-learn, React Vite, and MongoDB, operational, economic) and risk analysis."
            ]
        },
        {
            "week": 2,
            "from_date": "07/09/2026",
            "to_date": "13/09/2026",
            "points": [
                "Designed the multi-tier system architecture: React (Vite) single-page frontend, Flask REST API backend, MongoDB NoSQL database, and Google Gemini Generative AI service.",
                "Drew the Level 0 and Level 1 data flow diagrams (DFDs) representing user inputs, data preprocessing pipeline, ML inference, and prediction history persistence.",
                "Drew the UML diagrams: use case, sequence, activity, and class diagrams for prediction workflows and conversational automotive assistance.",
                "Designed MongoDB database schemas for User authentication, session management, and persistent prediction history records.",
                "Finalised hardware and software requirements and the technology stack (Python, Flask, Scikit-learn, React 18, Vite, Tailwind CSS, MongoDB, Gemini API)."
            ]
        },
        {
            "week": 3,
            "from_date": "14/09/2026",
            "to_date": "20/09/2026",
            "points": [
                "Cleaned the vehicle dataset: handled missing values, imputed missing CO2 ratings based on consumption ranges, and standardized transmission codes.",
                "Implemented outlier removal using the Interquartile Range (IQR 1.5x rule) on numeric features to eliminate skewed data points.",
                "Engineered categorical features: Ordinal encoding for 14 Vehicle Classes and 5 Transmission types, and One-Hot encoding for 4 Fuel Types.",
                "Standardized all 9 input features with StandardScaler and serialized the transformation object into scaled_data.sav.",
                "Trained the Linear Regression model using a 75/25 train-test split (random_state=51); validated regression performance metrics and serialized the model to trained_model_lr.sav."
            ]
        },
        {
            "week": 4,
            "from_date": "21/09/2026",
            "to_date": "27/09/2026",
            "points": [
                "Developed the Flask REST API backend with Flask-CORS cross-origin support and modular routing structure.",
                "Implemented the predictor class with input validation, inverse scaling, dual metric output (L/100km & MPG US), and efficiency rating categorization.",
                "Created endpoints /api/predict for consumption estimation, /api/options for dropdown metadata, and /api/health for system status.",
                "Integrated Google Generative AI (Gemini 2.5 Flash API) on endpoint /api/chat for real-time vehicular and eco-driving guidance.",
                "Engineered automotive domain-specific prompts and guardrails to ensure contextual advice and prevent out-of-domain hallucinations."
            ]
        },
        {
            "week": 5,
            "from_date": "28/09/2026",
            "to_date": "04/10/2026",
            "points": [
                "Initialized React 18 single-page application using Vite, configuring Tailwind CSS and Shadcn/ui component styling.",
                "Implemented the FuelConsumptionForm using React Hook Form and Zod schema validation for strict client-side parameter checks.",
                "Added intuitive form input controls: interactive sliders for Engine Size (1.0-8.0L), Cylinders (1-16), CO2 Rating (1-10), and dropdown selectors.",
                "Built responsive prediction result cards showing fuel consumption (L/100km), MPG conversion progress bar, CO2 emission calculations, and eco tips.",
                "Built the conversational AI chatbot interface (ChatbotPage.jsx) featuring Markdown rendering, animated typing indicators, and message history caching."
            ]
        },
        {
            "week": 6,
            "from_date": "05/10/2026",
            "to_date": "11/10/2026",
            "points": [
                "Implemented user authentication with password hashing (werkzeug.security), session management, and HTTP-only cookie support.",
                "Developed responsive authentication pages: SignupPage.jsx, LoginPage.jsx, and ProfilePage.jsx with profile edit functionality.",
                "Configured MongoDB database connection with automatic reconnection logic and collections for users and predictions.",
                "Created the prediction history dashboard (HistoryPage.jsx) displaying past predictions in an interactive tabular layout with timestamps.",
                "Implemented statistical analytics cards in the history page: total predictions, average fuel economy, mean CO2 emissions, and top vehicle classes."
            ]
        },
        {
            "week": 7,
            "from_date": "12/10/2026",
            "to_date": "18/10/2026",
            "points": [
                "Black-box test cases TC1 to TC15: boundary limits on engine displacement, invalid inputs, unauthorized route protection, duplicate accounts, and chatbot queries.",
                "White-box and automated API testing using test_app.py covering model inference, CORS policies, authentication tokens, and database write integrity.",
                "Performed cross-browser compatibility and UI testing across desktop, tablet, and mobile browsers with Framer Motion animations.",
                "Fixed bugs found during integration testing: resolved feature scaling order mismatch, tuned CORS origin regex patterns, and added MongoDB fallback for offline execution.",
                "Created automated startup scripts (start_backend.bat, start_frontend.bat) and drafted comprehensive project documentation (PAGES_DOCUMENTATION.md, HOW_TO_RUN.md)."
            ]
        },
        {
            "week": 8,
            "from_date": "19/10/2026",
            "to_date": "25/10/2026",
            "points": [
                "Final review of the project report and weekly logsheets with the project guide and incorporated suggested refinements.",
                "Preparation of the project presentation slide deck, architecture diagrams, and live demonstration script.",
                "Final check of the local runtime deployment with live vehicle test scenarios and Gemini AI chatbot interactions.",
                "Final submission of the project report, source code repository, and documentation artifacts.",
                "Successfully conducted the final project presentation and live system demonstration."
            ]
        }
    ]

    elements = []

    for i, w in enumerate(weeks_data):
        # Header block with logo text
        logo_html = "<para align=right><b>GHRaisoni</b><br/><font size=5 color='#555'>COLLEGE<br/>Engineering and<br/>Management<br/>Jalgaon</font></para>"
        header_table_data = [
            [
                Paragraph("", college_style), # spacer
                Paragraph("<b>G H Raisoni College of Engineering and Management, Jalgaon</b>", college_style),
                Paragraph(logo_html, logo_badge_style)
            ]
        ]
        header_table = Table(header_table_data, colWidths=[10*mm, 130*mm, 30*mm])
        header_table.setStyle(TableStyle([
            ('VALIGN', (0,0), (-1,-1), 'TOP'),
            ('ALIGN', (1,0), (1,0), 'CENTER'),
            ('ALIGN', (2,0), (2,0), 'RIGHT'),
        ]))
        elements.append(header_table)
        elements.append(Spacer(1, 3*mm))

        # Purple separator line
        elements.append(HRFlowable(width="100%", thickness=2, color=colors.HexColor('#5b2170'), spaceAfter=3*mm))

        # Department and Report Title
        elements.append(Paragraph("Department of CSE (Artificial Intelligence and Machine Learning)", dept_style))
        elements.append(Spacer(1, 1.5*mm))
        elements.append(Paragraph("PROJECT WEEKLY REPORT", report_title_style))
        elements.append(Spacer(1, 4.5*mm))

        # Project Name
        proj_text = "<b>Project Name:</b> FuelConsumptionAnalysis: An Intelligent Machine Learning and Generative AI Assistant for Vehicle Fuel Efficiency and Emissions Prediction"
        elements.append(Paragraph(proj_text, project_style))
        elements.append(Spacer(1, 4*mm))

        # Week info line (From Date ... To Date ...)
        week_line_data = [
            [
                Paragraph(f"Work done during week {w['week']}: From Date: {w['from_date']}", week_info_left),
                Paragraph(f"To Date: {w['to_date']}", week_info_right)
            ]
        ]
        week_table = Table(week_line_data, colWidths=[110*mm, 60*mm])
        week_table.setStyle(TableStyle([
            ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ]))
        elements.append(week_table)
        elements.append(Spacer(1, 3*mm))

        # Numbered Points
        for idx, pt in enumerate(w['points'], 1):
            pt_data = [
                [
                    Paragraph(f"<b>{idx}.</b>", ParagraphStyle('num', fontName='Times-Bold', fontSize=11.5, leading=16)),
                    Paragraph(pt, body_style)
                ]
            ]
            pt_table = Table(pt_data, colWidths=[8*mm, 162*mm])
            pt_table.setStyle(TableStyle([
                ('VALIGN', (0,0), (-1,-1), 'TOP'),
                ('LEFTPADDING', (0,0), (-1,-1), 0),
                ('RIGHTPADDING', (0,0), (-1,-1), 0),
                ('BOTTOMPADDING', (0,0), (-1,-1), 2.5*mm),
            ]))
            elements.append(pt_table)

        elements.append(Spacer(1, 5*mm))

        # Group Members
        elements.append(Paragraph("<b>Group Members :</b>", members_head_style))
        elements.append(Spacer(1, 1.5*mm))
        members = [
            "1. Mahesh Chaudhari",
            "2. Mahesh Patil (24213003)",
            "3. Group Member 3 (23113010)",
            "4. Group Member 4 (23113005)"
        ]
        for m in members:
            elements.append(Paragraph(m, member_style))
            elements.append(Spacer(1, 1*mm))

        elements.append(Spacer(1, 6*mm))

        # Signatures
        sig_data = [
            [
                Paragraph("<b>Guide Name & Sign</b>", sig_title_left),
                Paragraph("<b>HOD</b>", sig_title_right)
            ],
            [
                Paragraph("Dr. Swati Patil", guide_name_style),
                Paragraph("", guide_name_style)
            ]
        ]
        sig_table = Table(sig_data, colWidths=[100*mm, 70*mm])
        sig_table.setStyle(TableStyle([
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
            ('BOTTOMPADDING', (0,0), (-1,-1), 1.5*mm),
        ]))
        elements.append(sig_table)

        # PageBreak after every week except the last
        if i < len(weeks_data) - 1:
            elements.append(PageBreak())

    doc.build(elements)
    print(f"[SUCCESS] Generated: {filename}")

if __name__ == "__main__":
    out_pdf = os.path.join(os.path.dirname(os.path.abspath(__file__)), "PROJECT_WEEKLY_REPORT.pdf")
    create_report_pdf(out_pdf)
