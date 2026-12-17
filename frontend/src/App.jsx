import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import HomePage from './pages/HomePage'
import ChatbotPage from './pages/ChatbotPage'
import AboutUsPage from './pages/AboutUsPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import ProfilePage from './pages/ProfilePage'
import HistoryPage from './pages/HistoryPage'
import AnimatedCursor from './components/AnimatedCursor'
import ScrollAnimations from './components/ScrollAnimations'
import MeteorBackground from './components/MeteorBackground'
import FooterInfoPage from './components/FooterInfoPage'

function App() {
  return (
    <Router>
      <MeteorBackground />
      <AnimatedCursor />
      <ScrollAnimations />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/chatbot" element={<ChatbotPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/features" element={<FooterInfoPage page="features" />} />
        <Route path="/pricing" element={<FooterInfoPage page="pricing" />} />
        <Route path="/api" element={<FooterInfoPage page="api" />} />
        <Route path="/blog" element={<FooterInfoPage page="blog" />} />
        <Route path="/careers" element={<FooterInfoPage page="careers" />} />
        <Route path="/privacy" element={<FooterInfoPage page="privacy" />} />
        <Route path="/terms" element={<FooterInfoPage page="terms" />} />
        <Route path="/cookies" element={<FooterInfoPage page="cookies" />} />
      </Routes>
    </Router>
  )
}

export default App
