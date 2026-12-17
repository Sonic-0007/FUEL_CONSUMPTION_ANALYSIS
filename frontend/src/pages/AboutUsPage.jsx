import React from 'react'
import Header from '../components/Header'
import AboutUs from '../components/AboutUs'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'

function AboutUsPage() {
  return (
    <motion.div 
      className="relative min-h-screen flex flex-col dark bg-background text-foreground"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative z-10">
        <Header />
        <main className="flex-1">
          <AboutUs />
        </main>
        <Footer />
      </div>
    </motion.div>
  )
}

export default AboutUsPage

