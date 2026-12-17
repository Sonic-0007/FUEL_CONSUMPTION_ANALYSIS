import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'

function PredictionResult({ prediction }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8, rotateX: -20 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
        type: "spring",
        stiffness: 100
      }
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

  const getRatingIcon = (rating) => {
    const icons = {
      Excellent: '⭐',
      Good: '👍',
      Average: '➖',
      Poor: '⚠️',
    }
    return icons[rating] || icons.Average
  }

  return (
    <motion.div 
      className="mt-8 pt-8 border-t border-border"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="bg-gradient-to-br from-primary/10 via-card to-secondary/20 rounded-xl p-6 md:p-8 border-2 border-border shadow-lg"
        initial={{ opacity: 0, scale: 0.7, rotateY: -30 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ 
          duration: 1, 
          type: "spring", 
          stiffness: 100,
          ease: [0.6, -0.05, 0.01, 0.99]
        }}
      >
        <motion.h2 
          className="text-2xl md:text-3xl font-bold mb-6 text-center text-card-foreground"
          initial={{ opacity: 0, y: -30, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 150 }}
        >
          📊 Prediction Result
        </motion.h2>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Prediction Card */}
          <motion.div variants={itemVariants}>
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {prediction.fuel_consumption_l100km} L/100km
                </div>
                <p className="text-muted-foreground text-sm mb-4">Fuel Consumption</p>
                
                <div className="inline-block">
                  <div className={`px-4 py-2 rounded-full border-2 ${getRatingColor(prediction.efficiency_rating)}`}>
                    <span className="text-lg mr-2">{getRatingIcon(prediction.efficiency_rating)}</span>
                    <span className="font-semibold">{prediction.efficiency_rating}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          </motion.div>

          {/* Additional Metrics Card */}
          <motion.div variants={itemVariants}>
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardContent className="pt-6 space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground text-sm">MPG (US)</span>
                  <span className="text-lg font-semibold">
                    {prediction.fuel_consumption_mpg} mpg
                  </span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2.5">
                  <div
                    className="bg-primary h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((prediction.fuel_consumption_mpg / 50) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">CO₂ Emissions</span>
                  <span className="text-lg font-semibold">
                    {prediction.estimated_co2_emissions_kg_per_100km} kg/100km
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
          </motion.div>
        </motion.div>

        {/* Information Section */}
        <motion.div variants={itemVariants}>
          <Card className="mt-6 hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle>💡 What This Means</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <span className="mr-2 text-primary">•</span>
                <span>
                  Your vehicle will consume approximately <strong className="text-foreground">{prediction.fuel_consumption_l100km} liters</strong> of fuel per 100 kilometers.
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-primary">•</span>
                <span>
                  This is equivalent to <strong className="text-foreground">{prediction.fuel_consumption_mpg} miles per gallon (US)</strong>.
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-primary">•</span>
                <span>
                  Your vehicle has a <strong className="text-foreground">{prediction.efficiency_rating}</strong> fuel efficiency rating.
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-primary">•</span>
                <span>
                  Estimated CO₂ emissions: <strong className="text-foreground">{prediction.estimated_co2_emissions_kg_per_100km} kg</strong> per 100 km.
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>
        </motion.div>

        {/* Efficiency Tips */}
        <motion.div variants={itemVariants}>
          <Card className="mt-6 bg-gradient-to-r from-green-500/10 to-primary/10 border-green-500/30 border-2 hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-card-foreground">🌱 Tips for Better Fuel Efficiency</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Maintain proper tire pressure</li>
              <li>• Drive smoothly and avoid aggressive acceleration</li>
              <li>• Remove unnecessary weight from your vehicle</li>
              <li>• Keep your engine well-maintained</li>
              <li>• Use cruise control on highways when possible</li>
            </ul>
          </CardContent>
        </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default PredictionResult

