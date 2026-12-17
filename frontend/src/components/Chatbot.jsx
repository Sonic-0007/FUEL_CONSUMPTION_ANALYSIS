import React, { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Send, Bot, User, Loader2 } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import axios from 'axios'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function Chatbot() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "I'm your automotive assistant. I can help you with questions about fuel consumption, vehicle efficiency, engine specifications, and automotive technology. What would you like to know?"
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (e) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setLoading(true)

    try {
      const response = await axios.post(`${API_BASE_URL}/api/chat`, {
        message: userMessage
      })

      if (response.data.success) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: response.data.response
        }])
      } else {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: `Sorry, I encountered an error: ${response.data.error || 'Unknown error'}. Please try again.`
        }])
      }
    } catch (error) {
      console.error('Chat error:', error)
      let errorMessage = 'Failed to get response. Please check your connection and try again.'
      
      if (error.response) {
        // Server responded with error
        errorMessage = error.response.data?.error || `Error: ${error.response.status} ${error.response.statusText}`
      } else if (error.request) {
        // Request was made but no response received
        errorMessage = 'No response from server. Please check if the backend is running on http://localhost:5000'
      } else {
        // Something else happened
        errorMessage = error.message || 'An unexpected error occurred'
      }
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `❌ ${errorMessage}`
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <section ref={sectionRef} className="relative py-12 md:py-24 min-h-[calc(100vh-200px)]" style={{ zIndex: 10 }}>
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.6, -0.05, 0.01, 0.99],
              type: "spring",
              stiffness: 100
            }}
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              🤖 AI Automotive Assistant
            </motion.h2>
            <motion.p 
              className="text-muted-foreground text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Ask me anything about fuel consumption, vehicles, and automotive technology
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8, rotateX: -20 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : { opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            transition={{ 
              duration: 1, 
              delay: 0.3,
              ease: [0.6, -0.05, 0.01, 0.99],
              type: "spring",
              stiffness: 80
            }}
          >
            <Card className="border-2 shadow-xl bg-card h-[600px] md:h-[500px] flex flex-col overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5 border-b border-border flex-shrink-0">
              <CardTitle className="text-xl text-card-foreground flex items-center gap-2">
                <Bot className="h-5 w-5" />
                Chat Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 min-h-0">
                <AnimatePresence>
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30, scale: 0.9, x: message.role === 'user' ? 50 : -50 }}
                      animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.8, x: message.role === 'user' ? 50 : -50 }}
                      transition={{ 
                        duration: 0.5, 
                        delay: index * 0.05,
                        ease: [0.6, -0.05, 0.01, 0.99]
                      }}
                      className={`flex gap-3 ${
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                    {message.role === 'assistant' && (
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-4 py-3 break-words ${
                        message.role === 'user'
                          ? 'bg-[#000E99] text-white'
                          : 'bg-muted text-foreground border border-border'
                      }`}
                    >
                      {message.role === 'assistant' ? (
                        <div className="text-sm leading-relaxed prose prose-sm dark:prose-invert max-w-none prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-ul:text-foreground prose-ol:text-foreground prose-li:text-foreground">
                          <ReactMarkdown
                            components={{
                              h1: ({node, ...props}) => <h1 className="text-lg font-bold mt-4 mb-2 text-foreground" {...props} />,
                              h2: ({node, ...props}) => <h2 className="text-base font-bold mt-3 mb-2 text-foreground" {...props} />,
                              h3: ({node, ...props}) => <h3 className="text-sm font-semibold mt-2 mb-1 text-foreground" {...props} />,
                              p: ({node, ...props}) => <p className="mb-2 text-foreground" {...props} />,
                              ul: ({node, ...props}) => <ul className="list-disc list-inside mb-2 space-y-1 text-foreground" {...props} />,
                              ol: ({node, ...props}) => <ol className="list-decimal list-inside mb-2 space-y-1 text-foreground" {...props} />,
                              li: ({node, ...props}) => <li className="text-foreground" {...props} />,
                              strong: ({node, ...props}) => <strong className="font-semibold text-foreground" {...props} />,
                              em: ({node, ...props}) => <em className="italic text-foreground" {...props} />,
                            }}
                          >
                            {message.content}
                          </ReactMarkdown>
                        </div>
                      ) : (
                        <p className="text-sm whitespace-pre-wrap leading-relaxed break-words overflow-wrap-anywhere">
                          {message.content}
                        </p>
                      )}
                    </div>
                    {message.role === 'user' && (
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#000E99]/20 flex items-center justify-center">
                        <User className="h-4 w-4 text-[#000E99]" />
                      </div>
                    )}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {loading && (
                  <motion.div 
                    className="flex gap-3 justify-start"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                    <div className="bg-muted text-foreground border border-border rounded-2xl px-4 py-3">
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <motion.div 
                className="border-t border-border p-4 flex-shrink-0 bg-card"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <form onSubmit={handleSend} className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about fuel consumption, vehicles, or automotive technology..."
                    className="flex-1"
                    disabled={loading}
                  />
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Button
                      type="submit"
                      disabled={loading || !input.trim()}
                      className="bg-[#000E99] hover:bg-[#000E99]/90 text-white flex-shrink-0"
                    >
                      {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                    </Button>
                  </motion.div>
                </form>
              </motion.div>
            </CardContent>
          </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Chatbot

