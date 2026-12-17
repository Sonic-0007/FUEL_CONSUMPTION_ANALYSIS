import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  User, 
  Mail, 
  Calendar, 
  LogOut, 
  Settings, 
  Edit,
  ArrowLeft,
  Sparkles
} from 'lucide-react'
import axios from 'axios'
import Header from '../components/Header'
import Footer from '../components/Footer'

function ProfilePage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [editData, setEditData] = useState({ name: '', email: '' })
  const [editError, setEditError] = useState('')
  const [editLoading, setEditLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      // Try to get user from API
      axios.get('http://localhost:5000/api/auth/me', {
        withCredentials: true
      })
      .then(response => {
        if (response.data.success) {
          setUser(response.data.user)
          localStorage.setItem('user', JSON.stringify(response.data.user))
        } else {
          navigate('/login')
        }
      })
      .catch(() => {
        navigate('/login')
      })
      .finally(() => {
        setLoading(false)
      })
      return
    }
    setLoading(false)
  }, [navigate])

  const handleEdit = () => {
    setEditing(true)
    setEditData({
      name: user.name,
      email: user.email
    })
    setEditError('')
  }

  const handleCancelEdit = () => {
    setEditing(false)
    setEditData({ name: '', email: '' })
    setEditError('')
  }

  const handleSaveEdit = async () => {
    setEditError('')
    setEditLoading(true)

    try {
      const response = await axios.put('http://localhost:5000/api/auth/update', editData, {
        withCredentials: true
      })

      if (response.data.success) {
        setUser(response.data.user)
        localStorage.setItem('user', JSON.stringify(response.data.user))
        setEditing(false)
      }
    } catch (err) {
      setEditError(err.response?.data?.error || 'Failed to update profile. Please try again.')
    } finally {
      setEditLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/logout', {}, {
        withCredentials: true
      })
      localStorage.removeItem('user')
      navigate('/')
    } catch (err) {
      localStorage.removeItem('user')
      navigate('/')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center dark bg-background">
        <motion.div
          className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    )
  }

  if (!user) {
    return null
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    } catch {
      return 'N/A'
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col dark bg-background text-foreground">
      <div className="relative z-10">
        <Header />
        <main className="flex-1 py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-6"
            >
              <Link
                to="/home"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </motion.div>

            {/* Profile Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-card border border-border rounded-2xl p-8 mb-8 shadow-lg"
            >
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative"
                >
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-4xl text-primary-foreground shadow-lg">
                    <User className="w-16 h-16" />
                  </div>
                  <motion.div
                    className="absolute -top-2 -right-2"
                    animate={{
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                  >
                    <Sparkles className="w-8 h-8 text-primary" />
                  </motion.div>
                </motion.div>
                
                <div className="flex-1 text-center md:text-left">
                  <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
                  >
                    {user.name}
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-muted-foreground text-lg"
                  >
                    {user.email}
                  </motion.p>
                </div>
              </div>
            </motion.div>

            {/* Profile Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-card border border-border rounded-2xl p-8 mb-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Settings className="w-6 h-6" />
                Account Information
              </h2>
              
              <div className="space-y-4">
                {editing ? (
                  <>
                    {editError && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm"
                      >
                        {editError}
                      </motion.div>
                    )}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-sm font-medium mb-2">Full Name</label>
                        <input
                          type="text"
                          value={editData.name}
                          onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email Address</label>
                        <input
                          type="email"
                          value={editData.email}
                          onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        />
                      </div>
                      <div className="flex gap-3">
                        <motion.button
                          onClick={handleSaveEdit}
                          disabled={editLoading}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                        >
                          {editLoading ? 'Saving...' : 'Save Changes'}
                        </motion.button>
                        <motion.button
                          onClick={handleCancelEdit}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex-1 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors"
                        >
                          Cancel
                        </motion.button>
                      </div>
                    </motion.div>
                  </>
                ) : (
                  <>
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border"
                    >
                      <Mail className="w-5 h-5 text-primary" />
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground">Email Address</p>
                        <p className="font-medium">{user.email}</p>
                      </div>
                    </motion.div>

                    <motion.div
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border"
                    >
                      <User className="w-5 h-5 text-primary" />
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground">Full Name</p>
                        <p className="font-medium">{user.name}</p>
                      </div>
                    </motion.div>
                  </>
                )}

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border"
                >
                  <Calendar className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Member Since</p>
                    <p className="font-medium">{formatDate(user.created_at)}</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Actions */}
            {!editing && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.button
                  onClick={handleEdit}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  <Edit className="w-5 h-5" />
                  Edit Profile
                </motion.button>
              
                <motion.button
                  onClick={handleLogout}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-6 py-3 bg-destructive text-destructive-foreground rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-destructive/90 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  Logout
                </motion.button>
              </motion.div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default ProfilePage

