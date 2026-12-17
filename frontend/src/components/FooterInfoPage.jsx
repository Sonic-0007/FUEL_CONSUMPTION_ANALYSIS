import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { motion } from 'framer-motion'

const content = {
  features: {
    title: 'Features',
    subtitle: 'Everything Fuel Predictor offers',
    sections: [
      { heading: 'Accurate Predictions', text: 'Our machine learning model analyzes engine size, cylinders, fuel type, and vehicle class to predict fuel consumption with high accuracy.' },
      { heading: 'Prediction History', text: 'Every prediction you make is saved to your account so you can review and compare past results anytime from the History page.' },
      { heading: 'AI Chatbot', text: 'Ask fuel efficiency questions in plain language and get instant answers powered by Gemini AI.' },
      { heading: 'User Profiles', text: 'Create an account to save your preferences, track predictions, and manage your profile securely.' },
    ],
  },
  pricing: {
    title: 'Pricing',
    subtitle: 'Simple, transparent plans',
    sections: [
      { heading: 'Free', text: 'Unlimited fuel consumption predictions, prediction history, and access to the AI chatbot — completely free.' },
      { heading: 'Pro (Coming Soon)', text: 'Advanced analytics, exportable reports, and API access for integrating predictions into your own tools.' },
    ],
  },
  api: {
    title: 'API',
    subtitle: 'Integrate predictions anywhere',
    sections: [
      { heading: 'Health Endpoint', text: 'GET /api/health — verify the model and scaler are loaded and the API is running.' },
      { heading: 'Predict Endpoint', text: 'POST /api/predict — send vehicle specifications (engine size, cylinders, fuel type, vehicle class) and receive a predicted fuel consumption value.' },
      { heading: 'Chatbot Endpoint', text: 'POST /api/chatbot — ask natural language questions about fuel efficiency and get AI-powered answers.' },
    ],
  },
  blog: {
    title: 'Blog',
    subtitle: 'Latest from the Fuel Predictor team',
    sections: [
      { heading: 'Understanding Fuel Consumption Ratings', text: 'Learn how engine size, weight, and fuel type affect your vehicle\'s efficiency and what the numbers really mean.' },
      { heading: 'Tips to Reduce Fuel Consumption', text: 'Simple driving and maintenance habits that can noticeably improve your vehicle\'s fuel economy.' },
      { heading: 'How Our Prediction Model Works', text: 'A look behind the scenes at the linear regression model and feature scaling pipeline.' },
    ],
  },
  careers: {
    title: 'Careers',
    subtitle: 'Join the Fuel Predictor team',
    sections: [
      { heading: 'Why Work With Us', text: 'We build tools that help people make smarter, more sustainable vehicle choices.' },
      { heading: 'Open Roles', text: 'We are currently a small academic team. Roles in machine learning, frontend development, and data analysis will be posted here when available.' },
      { heading: 'Get In Touch', text: 'Interested in collaborating? Reach out through the About page for contact details.' },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How we handle your data',
    sections: [
      { heading: 'Data We Collect', text: 'We store your account details and prediction history to provide the service. We do not sell your data to third parties.' },
      { heading: 'Data Security', text: 'Passwords are hashed with bcrypt and sessions are protected. API keys and credentials are stored in server-side environment variables.' },
      { heading: 'Your Choices', text: 'You can update or delete your account information from the Profile page at any time.' },
    ],
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'The rules of the road',
    sections: [
      { heading: 'Use of the Service', text: 'Fuel Predictor provides estimates for informational purposes only. Actual fuel consumption may vary based on driving conditions.' },
      { heading: 'Accounts', text: 'You are responsible for keeping your account credentials secure and for activity under your account.' },
      { heading: 'Changes', text: 'We may update these terms as the service evolves. Continued use of Fuel Predictor means you accept the updated terms.' },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    subtitle: 'How we use cookies',
    sections: [
      { heading: 'Essential Cookies', text: 'We use session cookies to keep you logged in while you use the application.' },
      { heading: 'Analytics', text: 'We may use basic analytics to understand how the app is used and to improve the experience.' },
      { heading: 'Managing Cookies', text: 'You can disable cookies in your browser settings, though some features like login sessions will not work without them.' },
    ],
  },
}

function FooterInfoPage({ page }) {
  const data = content[page] || { title: 'Page', subtitle: '', sections: [] }
  return (
    <motion.div
      className="relative min-h-screen flex flex-col dark bg-background text-foreground"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative z-10">
        <Header />
        <main className="flex-1 container px-4 py-16 max-w-4xl">
          <motion.h1
            className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            {data.title}
          </motion.h1>
          <p className="text-muted-foreground mb-10">{data.subtitle}</p>
          <div className="space-y-8">
            {data.sections.map((s, i) => (
              <motion.section
                key={s.heading}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="border border-border rounded-lg p-6 bg-muted/10"
              >
                <h2 className="text-xl font-semibold mb-2">{s.heading}</h2>
                <p className="text-muted-foreground leading-relaxed">{s.text}</p>
              </motion.section>
            ))}
          </div>
        </main>
        <Footer />
      </div>
    </motion.div>
  )
}

export default FooterInfoPage
