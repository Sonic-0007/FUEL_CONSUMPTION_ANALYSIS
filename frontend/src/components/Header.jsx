import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogIn, LogOut, User, History } from 'lucide-react'
import axios from 'axios'

function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const isHomePage = location.pathname === '/home'
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/logout', {}, {
        withCredentials: true
      })
      localStorage.removeItem('user')
      setUser(null)
      navigate('/')
    } catch (err) {
      console.error('Logout error:', err)
      localStorage.removeItem('user')
      setUser(null)
      navigate('/')
    }
  }

  return (
    <motion.header
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-lg border-border"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="container flex h-16 items-center justify-between px-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Link to={user ? "/home" : "/"} className="flex items-center gap-2 group">
            <motion.div
              className="text-2xl"
              whileHover={{ scale: 1.2, rotate: 10 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              🚗
            </motion.div>
            <div className="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent group-hover:from-primary/80 group-hover:to-primary/50 transition-all duration-300">
              Fuel Predictor
            </div>
          </Link>
        </motion.div>
        <nav className="hidden md:flex items-center gap-6">
          {/* Always available Home link */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to={user ? "/home" : "/"}
              className={`text-sm font-medium transition-colors ${isHomePage ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
            >
              <motion.span whileHover={{ y: -2 }} className="block">
                Home
              </motion.span>
            </Link>
          </motion.div>

          {isHomePage && (
            <>
              <motion.a
                href="#predict"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Predict
              </motion.a>
              <motion.a
                href="#reviews"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Reviews
              </motion.a>
            </>
          )}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: isHomePage ? 0.5 : 0.2 }}
          >
            <Link
              to="/about"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <motion.span whileHover={{ y: -2 }} className="block">
                About
              </motion.span>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: isHomePage ? 0.6 : 0.3 }}
          >
            <Link
              to="/chatbot"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <motion.span whileHover={{ y: -2 }} className="block">
                Chatbot
              </motion.span>
            </Link>
          </motion.div>
          {user ? (
            <>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: isHomePage ? 0.7 : 0.4 }}
              >
                <Link
                  to="/history"
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  <motion.span whileHover={{ y: -2 }} className="flex items-center gap-1">
                    <History className="w-4 h-4" />
                    History
                  </motion.span>
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: isHomePage ? 0.8 : 0.5 }}
                className="flex items-center gap-3"
              >
                <Link to="/profile">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-muted cursor-pointer"
                  >
                    <User className="w-4 h-4" />
                    <span>{user.name}</span>
                  </motion.div>
                </Link>
                <motion.button
                  onClick={handleLogout}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-destructive/90 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </motion.button>
              </motion.div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: isHomePage ? 0.7 : 0.4 }}
            >
              <Link
                to="/login"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors"
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
            </motion.div>
          )}
        </nav>
      </div>
    </motion.header>
  )
}

export default Header

