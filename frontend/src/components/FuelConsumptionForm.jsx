import React, { useState, useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import axios from 'axios'
import PredictionResult from './PredictionResult'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import FormSelect from './FormSelect'
import { motion, useInView } from 'framer-motion'

// Zod validation schema
const fuelConsumptionSchema = z.object({
  vehicle_class: z.string().min(1, 'Vehicle class is required'),
  engine_size: z.number()
    .min(1.0, 'Engine size must be at least 1.0L')
    .max(8.0, 'Engine size must be at most 8.0L')
    .step(0.1, 'Engine size must be in increments of 0.1'),
  cylinders: z.number()
    .int('Cylinders must be a whole number')
    .min(1, 'Must have at least 1 cylinder')
    .max(16, 'Cannot have more than 16 cylinders'),
  transmission: z.string().min(1, 'Transmission type is required'),
  co2_rating: z.number()
    .int('CO2 rating must be a whole number')
    .min(1, 'CO2 rating must be at least 1')
    .max(10, 'CO2 rating must be at most 10'),
  fuel_type: z.string().min(1, 'Fuel type is required'),
  vehicle_age: z.number()
    .int('Vehicle age must be a whole number')
    .min(0, 'Vehicle age cannot be negative')
    .max(30, 'Vehicle age maximum 30 years'),
  mileage: z.number()
    .min(0, 'Mileage cannot be negative')
    .max(500000, 'Mileage maximum 500,000 km'),
})

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function FuelConsumptionForm() {
  const [options, setOptions] = useState({
    vehicle_classes: [
      'Two-seater', 'Minicompact', 'Compact', 'Subcompact', 'Mid-size',
      'Full-size', 'SUV: Small', 'SUV: Standard', 'Minivan',
      'Station wagon: Small', 'Station wagon: Mid-size', 'Pickup truck: Small',
      'Special purpose vehicle', 'Pickup truck: Standard'
    ],
    transmissions: ['AV', 'AM', 'M', 'AS', 'A'],
    fuel_types: [
      { "value": "D", "label": "D - Diesel" },
      { "value": "E", "label": "E - Ethanol" },
      { "value": "X", "label": "X - Regular Gasoline" },
      { "value": "Z", "label": "Z - Premium Gasoline" }
    ],
    engine_size_range: { "min": 1.0, "max": 8.0, "step": 0.1 },
    cylinders_range: { "min": 1, "max": 16 },
    co2_rating_range: { "min": 1, "max": 10 }
  })
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(fuelConsumptionSchema),
    defaultValues: {
      vehicle_class: '',
      engine_size: 2.0,
      cylinders: 4,
      transmission: '',
      co2_rating: 5,
      fuel_type: '',
      vehicle_age: 0,
      mileage: 0,
    },
  })

  // Animation hooks - MUST be before any early returns
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  // Fetch form options in background (optional - form works with defaults)
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/options`, {
          timeout: 5000,
          withCredentials: true
        })
        if (response.data) {
          setOptions(response.data)
        }
      } catch (err) {
        // Silently fail - form will use default options
        console.log('Could not fetch options from API, using defaults')
      }
    }
    fetchOptions()
  }, [])

  const onSubmit = async (data) => {
    setLoading(true)
    setError(null)
    setPrediction(null)

    try {
      const response = await axios.post(`${API_BASE_URL}/api/predict`, data, {
        withCredentials: true
      })
      if (response.data.success) {
        setPrediction(response.data.prediction)
      } else {
        setError(response.data.error || 'Prediction failed')
      }
    } catch (err) {
      console.error('Prediction error:', err)
      setError(
        err.response?.data?.error ||
        'Failed to get prediction. Please check your connection and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    reset()
    setPrediction(null)
    setError(null)
  }


  return (
    <section id="predict" ref={ref} className="relative py-12 md:py-24" style={{ zIndex: 10 }}>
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
              Predict Fuel Consumption
            </motion.h2>
            <motion.p
              className="text-muted-foreground text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Enter your vehicle specifications to get accurate fuel consumption predictions
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8, rotateY: -20 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateY: 0 } : { opacity: 1, y: 0, scale: 1, rotateY: 0 }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: [0.6, -0.05, 0.01, 0.99],
              type: "spring",
              stiffness: 80
            }}
          >
            <Card className="border-2 shadow-xl bg-card hover:shadow-2xl transition-shadow duration-300">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5 border-b border-border">
                <CardTitle className="text-2xl text-card-foreground">Vehicle Information</CardTitle>
                <CardDescription className="text-base">Fill in all the details about your vehicle</CardDescription>
              </CardHeader>
              <CardContent>
                <motion.form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                  variants={containerVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "visible"}
                >
                  {/* Vehicle Class */}
                  <motion.div className="space-y-2" variants={itemVariants}>
                    <Label htmlFor="vehicle_class">
                      Vehicle Class <span className="text-destructive">*</span>
                    </Label>
                    <select
                      id="vehicle_class"
                      {...register('vehicle_class')}
                      className="flex h-10 w-full rounded-2xl border-2 border-input px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 hover:border-primary/50 transition-colors"
                      style={{
                        backgroundColor: 'hsl(var(--background))',
                        color: 'hsl(var(--foreground))'
                      }}
                    >
                      <option value="">Select vehicle class</option>
                      {options.vehicle_classes.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.vehicle_class && (
                      <p className="text-sm text-destructive">{errors.vehicle_class.message}</p>
                    )}
                  </motion.div>

                  {/* Engine Size and Cylinders */}
                  <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6" variants={itemVariants}>
                    <div className="space-y-2">
                      <Label htmlFor="engine_size">
                        Engine Size (L) <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="engine_size"
                        type="number"
                        step="0.1"
                        min="1.0"
                        max="8.0"
                        placeholder="e.g., 2.4"
                        {...register('engine_size', { valueAsNumber: true })}
                      />
                      {errors.engine_size && (
                        <p className="text-sm text-destructive">{errors.engine_size.message}</p>
                      )}
                      <p className="text-xs text-muted-foreground">Range: 1.0 - 8.0 L</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cylinders">
                        Number of Cylinders <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="cylinders"
                        type="number"
                        min="1"
                        max="16"
                        placeholder="e.g., 4"
                        {...register('cylinders', { valueAsNumber: true })}
                      />
                      {errors.cylinders && (
                        <p className="text-sm text-destructive">{errors.cylinders.message}</p>
                      )}
                      <p className="text-xs text-muted-foreground">Range: 1 - 16</p>
                    </div>
                  </motion.div>

                  {/* Transmission and CO2 Rating */}
                  <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6" variants={itemVariants}>
                    <div className="space-y-2">
                      <Label htmlFor="transmission">
                        Transmission <span className="text-destructive">*</span>
                      </Label>
                      <select
                        id="transmission"
                        {...register('transmission')}
                        className="flex h-10 w-full rounded-2xl border-2 border-input px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 hover:border-primary/50 transition-colors"
                        style={{
                          backgroundColor: 'hsl(var(--background))',
                          color: 'hsl(var(--foreground))'
                        }}
                      >
                        <option value="">Select transmission</option>
                        {options.transmissions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.transmission && (
                        <p className="text-sm text-destructive">{errors.transmission.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="co2_rating">
                        CO2 Rating <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="co2_rating"
                        type="number"
                        min="1"
                        max="10"
                        placeholder="e.g., 5"
                        {...register('co2_rating', { valueAsNumber: true })}
                      />
                      {errors.co2_rating && (
                        <p className="text-sm text-destructive">{errors.co2_rating.message}</p>
                      )}
                      <p className="text-xs text-muted-foreground">Range: 1 - 10 (10 is best)</p>
                    </div>
                  </motion.div>

                  {/* Fuel Type */}
                  <motion.div className="space-y-2" variants={itemVariants}>
                    <Label htmlFor="fuel_type">
                      Fuel Type <span className="text-destructive">*</span>
                    </Label>
                    <select
                      id="fuel_type"
                      {...register('fuel_type')}
                      className="flex h-10 w-full rounded-2xl border-2 border-input px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 hover:border-primary/50 transition-colors"
                      style={{
                        backgroundColor: 'hsl(var(--background))',
                        color: 'hsl(var(--foreground))'
                      }}
                    >
                      <option value="">Select fuel type</option>
                      {options.fuel_types.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.fuel_type && (
                      <p className="text-sm text-destructive">{errors.fuel_type.message}</p>
                    )}
                  </motion.div>

                  {/* Vehicle Condition: Age & Mileage */}
                  <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6" variants={itemVariants}>
                    <div className="space-y-2">
                      <Label htmlFor="vehicle_age">
                        Vehicle Age (Years) <span className="text-muted-foreground">(0 = Brand New)</span>
                      </Label>
                      <Input
                        id="vehicle_age"
                        type="number"
                        min="0"
                        max="30"
                        placeholder="e.g., 0 for new, 5 for used"
                        {...register('vehicle_age', { valueAsNumber: true })}
                      />
                      {errors.vehicle_age && (
                        <p className="text-sm text-destructive">{errors.vehicle_age.message}</p>
                      )}
                      <p className="text-xs text-muted-foreground">Accounts for engine wear & tear over time</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mileage">
                        Kilometers Driven (Mileage km)
                      </Label>
                      <Input
                        id="mileage"
                        type="number"
                        min="0"
                        max="500000"
                        placeholder="e.g., 65000"
                        {...register('mileage', { valueAsNumber: true })}
                      />
                      {errors.mileage && (
                        <p className="text-sm text-destructive">{errors.mileage.message}</p>
                      )}
                      <p className="text-xs text-muted-foreground">Second-hand vs. New car comparison factor</p>
                    </div>
                  </motion.div>

                  {/* Error Message */}
                  {error && (
                    <motion.div
                      className="bg-destructive/10 border border-destructive/20 rounded-lg p-4"
                      initial={{ opacity: 0, scale: 0.8, x: -50 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
                    >
                      <p className="text-sm text-destructive">{error}</p>
                    </motion.div>
                  )}

                  {/* Buttons */}
                  <motion.div
                    className="flex flex-col sm:flex-row gap-4 pt-4"
                    variants={itemVariants}
                  >
                    <motion.div
                      className="flex-1"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        type="submit"
                        disabled={isSubmitting || loading}
                        className="w-full"
                      >
                        {loading || isSubmitting ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Predicting...
                          </>
                        ) : (
                          '🔍 Predict Fuel Consumption'
                        )}
                      </Button>
                    </motion.div>
                    <motion.div
                      className="flex-1"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleReset}
                        className="w-full"
                      >
                        Reset Form
                      </Button>
                    </motion.div>
                  </motion.div>
                </motion.form>

                {/* Prediction Result */}
                {prediction && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <PredictionResult prediction={prediction} />
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default FuelConsumptionForm
