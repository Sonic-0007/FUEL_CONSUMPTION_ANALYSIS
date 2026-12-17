import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  History, 
  Calendar,
  TrendingUp,
  Fuel
} from 'lucide-react'
import axios from 'axios'
import Header from '../components/Header'
import Footer from '../components/Footer'

function HistoryPage() {
  const [predictions, setPredictions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      navigate('/login')
      return
    }

    fetchPredictions()
  }, [navigate])

  const fetchPredictions = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:5000/api/predictions/history', {
        withCredentials: true
      })

      if (response.data.success) {
        setPredictions(response.data.predictions)
      } else {
        setError('Failed to load prediction history')
      }
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/login')
      } else {
        setError('Failed to load prediction history. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    try {
      const date = new Date(dateString)
      return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch {
      return 'N/A'
    }
  }

  const getRatingColor = (rating) => {
    const colors = {
      Excellent: 'bg-green-500/10 text-green-700 border-green-500/20',
      Good: 'bg-primary/10 text-primary border-primary/20',
      Average: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20',
      Poor: 'bg-destructive/10 text-destructive border-destructive/20',
    }
    return colors[rating] || colors.Average
  }

  const getFuelTypeLabel = (fuelType) => {
    const labels = {
      'D': 'Diesel',
      'E': 'Ethanol',
      'X': 'Regular Gasoline',
      'Z': 'Premium Gasoline'
    }
    return labels[fuelType] || fuelType
  }

  if (loading) {
    return (
      <div className="relative min-h-screen flex flex-col dark bg-background text-foreground">
        <div className="relative z-10">
          <Header />
          <main className="flex-1 py-20 px-4 flex items-center justify-center">
            <motion.div
              className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
          </main>
          <Footer />
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen flex flex-col dark bg-background text-foreground">
      <div className="relative z-10">
        <Header />
        <main className="flex-1 py-20 px-4">
          <div className="container mx-auto max-w-7xl">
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

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent flex items-center gap-3">
                <History className="w-10 h-10 text-primary" />
                Prediction History
              </h1>
              <p className="text-muted-foreground text-lg">
                View all your fuel consumption predictions
              </p>
            </motion.div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive"
              >
                {error}
              </motion.div>
            )}

            {/* Table */}
            {predictions.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card border border-border rounded-2xl p-12 text-center"
              >
                <Fuel className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">No Predictions Yet</h3>
                <p className="text-muted-foreground mb-6">
                  Start making predictions to see them here
                </p>
                <Link to="/home">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Make a Prediction
                  </motion.button>
                </Link>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50 border-b border-border">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Vehicle Class</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Engine Size</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Cylinders</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Transmission</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Fuel Type</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Consumption</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">MPG</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Rating</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">CO2 (kg/100km)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {predictions.map((pred, index) => (
                        <motion.tr
                          key={pred.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-b border-border hover:bg-muted/30 transition-colors"
                        >
                          <td className="px-6 py-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              {formatDate(pred.created_at)}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm font-medium">{pred.input?.vehicle_class || 'N/A'}</td>
                          <td className="px-6 py-4 text-sm">{pred.input?.engine_size || 'N/A'}L</td>
                          <td className="px-6 py-4 text-sm">{pred.input?.cylinders || 'N/A'}</td>
                          <td className="px-6 py-4 text-sm">{pred.input?.transmission || 'N/A'}</td>
                          <td className="px-6 py-4 text-sm">{getFuelTypeLabel(pred.input?.fuel_type)}</td>
                          <td className="px-6 py-4 text-sm font-semibold text-primary">
                            {pred.result?.fuel_consumption_l100km || 'N/A'} L/100km
                          </td>
                          <td className="px-6 py-4 text-sm">{pred.result?.fuel_consumption_mpg || 'N/A'}</td>
                          <td className="px-6 py-4 text-sm">
                            <span className={`px-3 py-1 rounded-full border ${getRatingColor(pred.result?.efficiency_rating)}`}>
                              {pred.result?.efficiency_rating || 'N/A'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm">{pred.result?.estimated_co2_emissions_kg_per_100km || 'N/A'}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* Stats Summary */}
            {predictions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <div className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <TrendingUp className="w-6 h-6 text-primary" />
                    <h3 className="font-semibold">Total Predictions</h3>
                  </div>
                  <p className="text-3xl font-bold text-primary">{predictions.length}</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Fuel className="w-6 h-6 text-primary" />
                    <h3 className="font-semibold">Average Consumption</h3>
                  </div>
                  <p className="text-3xl font-bold text-primary">
                    {predictions.length > 0
                      ? (predictions.reduce((sum, p) => sum + (p.result?.fuel_consumption_l100km || 0), 0) / predictions.length).toFixed(2)
                      : '0.00'} L/100km
                  </p>
                </div>
                <div className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar className="w-6 h-6 text-primary" />
                    <h3 className="font-semibold">Last Prediction</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {predictions.length > 0 ? formatDate(predictions[0].created_at) : 'N/A'}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default HistoryPage

