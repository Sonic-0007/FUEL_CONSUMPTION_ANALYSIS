import React from 'react'
import Header from '../components/Header'
import Chatbot from '../components/Chatbot'
import Footer from '../components/Footer'

function ChatbotPage() {
  return (
    <div className="relative min-h-screen flex flex-col dark bg-background text-foreground">
      <div className="relative z-10">
        <Header />
        <main className="flex-1">
          <Chatbot />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default ChatbotPage

