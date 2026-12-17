import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Fuel, Zap, Shield, TrendingUp, Users, Award } from 'lucide-react'

function AboutUs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  const features = [
    {
      icon: Fuel,
      title: 'Accurate Predictions',
      description: 'Our advanced machine learning models provide highly accurate fuel consumption predictions based on your vehicle specifications.'
    },
    {
      icon: Zap,
      title: 'Fast & Efficient',
      description: 'Get instant predictions without any delays. Our system processes your data in real-time for immediate results.'
    },
    {
      icon: Shield,
      title: 'Data Privacy',
      description: 'Your vehicle data is completely secure. We never store or share your personal information with third parties.'
    },
    {
      icon: TrendingUp,
      title: 'Cost Savings',
      description: 'Make informed decisions about your vehicle purchase and save money on fuel costs with our accurate predictions.'
    },
    {
      icon: Users,
      title: 'User-Friendly',
      description: 'Simple and intuitive interface designed for everyone, from car enthusiasts to everyday drivers.'
    },
    {
      icon: Award,
      title: 'Trusted by Thousands',
      description: 'Join thousands of satisfied users who rely on our predictions for their vehicle purchasing decisions.'
    }
  ]

  const stats = [
    { number: '10K+', label: 'Active Users' },
    { number: '50K+', label: 'Predictions Made' },
    { number: '98%', label: 'Accuracy Rate' },
    { number: '4.9/5', label: 'User Rating' }
  ]

  return (
    <section ref={ref} className="relative py-12 md:py-24 bg-background" style={{ zIndex: 10 }}>
      <div className="container px-4">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            duration: 0.8, 
            ease: [0.6, -0.05, 0.01, 0.99],
            type: "spring",
            stiffness: 100
          }}
        >
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.3, rotateX: -90 }}
            animate={isInView ? { opacity: 1, scale: 1, rotateX: 0 } : { opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ 
              duration: 1, 
              delay: 0.2,
              type: "spring",
              stiffness: 100
            }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            About Fuel Predictor
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.4,
              ease: [0.6, -0.05, 0.01, 0.99]
            }}
          >
            We are dedicated to helping you make informed decisions about your vehicle by providing accurate fuel consumption predictions using advanced machine learning technology.
          </motion.p>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          className="max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 50, scale: 0.95, rotateX: -20 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : { opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          transition={{ 
            duration: 1, 
            delay: 0.3,
            ease: [0.6, -0.05, 0.01, 0.99],
            type: "spring",
            stiffness: 80
          }}
          whileHover={{ scale: 1.01, y: -5 }}
        >
          <motion.div
            whileHover={{ scale: 1.01, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-2 shadow-xl bg-card hover:shadow-2xl transition-shadow duration-300">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5 border-b border-border">
                <motion.div
                  initial={{ opacity: 0, x: -30, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 1, x: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.5,
                    type: "spring",
                    stiffness: 150
                  }}
                  whileHover={{ x: 5, scale: 1.02 }}
                >
                  <CardTitle className="text-3xl text-card-foreground">Our Mission</CardTitle>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -30, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 1, x: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.6,
                    type: "spring",
                    stiffness: 150
                  }}
                  whileHover={{ x: 5 }}
                >
                  <CardDescription className="text-base">What drives us forward</CardDescription>
                </motion.div>
              </CardHeader>
            <CardContent className="pt-6">
              <motion.p 
                className="text-muted-foreground text-lg leading-relaxed mb-4"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.7,
                  ease: [0.6, -0.05, 0.01, 0.99]
                }}
                whileHover={{ x: 5, scale: 1.01 }}
              >
                At Fuel Predictor, our mission is to empower consumers with accurate, data-driven insights about vehicle fuel consumption. We believe that everyone deserves access to reliable information when making one of life's most significant purchases.
              </motion.p>
              <motion.p 
                className="text-muted-foreground text-lg leading-relaxed"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.8,
                  ease: [0.6, -0.05, 0.01, 0.99]
                }}
                whileHover={{ x: 5, scale: 1.01 }}
              >
                By leveraging cutting-edge machine learning algorithms and comprehensive vehicle data, we provide predictions that help you understand the true cost of ownership and make environmentally conscious choices.
              </motion.p>
            </CardContent>
          </Card>
          </motion.div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "visible"}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center"
            >
              <Card className="border-2 hover:border-primary/50 hover:shadow-xl transition-all duration-300 bg-card">
                <CardContent className="pt-6">
                  <motion.div
                    className="text-3xl md:text-4xl font-bold text-primary mb-2"
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: 0.5 + index * 0.1, 
                      type: "spring",
                      stiffness: 200,
                      damping: 10
                    }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                  >
                    {stat.number}
                  </motion.div>
                  <motion.p 
                    className="text-muted-foreground text-sm md:text-base"
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  >
                    {stat.label}
                  </motion.p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Section */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.5, y: -30 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.7,
              type: "spring",
              stiffness: 150
            }}
            whileHover={{ scale: 1.05 }}
          >
            Why Choose Us?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, rotateX: -20 }}
                  animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.7 + index * 0.1,
                    ease: [0.6, -0.05, 0.01, 0.99],
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ y: -10, scale: 1.02, rotateY: 5 }}
                >
                  <Card className="h-full border-2 hover:border-primary/50 hover:shadow-xl transition-all duration-300 bg-card">
                    <CardHeader>
                      <motion.div
                        className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4"
                        initial={{ opacity: 0, scale: 0, rotate: -180 }}
                        animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 0.8 + index * 0.1,
                          type: "spring",
                          stiffness: 200
                        }}
                        whileHover={{ 
                          rotate: 360, 
                          scale: 1.2, 
                          backgroundColor: 'rgba(59, 130, 246, 0.2)',
                          transition: { duration: 0.6 }
                        }}
                      >
                        <motion.div
                          whileHover={{ scale: 1.3, rotate: 15 }}
                        >
                          <Icon className="h-6 w-6 text-primary" />
                        </motion.div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                      >
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                      </motion.div>
                    </CardHeader>
                    <CardContent>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
                      >
                        <CardDescription className="text-base leading-relaxed">
                          {feature.description}
                        </CardDescription>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Technology Section */}
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            duration: 1, 
            delay: 1.2,
            ease: [0.6, -0.05, 0.01, 0.99],
            type: "spring",
            stiffness: 80
          }}
        >
          <motion.div
            whileHover={{ scale: 1.01, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-2 shadow-xl bg-gradient-to-br from-primary/5 via-card to-secondary/10 hover:shadow-2xl transition-shadow duration-300">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5 border-b border-border">
                <motion.div
                  initial={{ opacity: 0, x: -30, scale: 0.9, rotateY: -20 }}
                  animate={isInView ? { opacity: 1, x: 0, scale: 1, rotateY: 0 } : { opacity: 1, x: 0, scale: 1, rotateY: 0 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 1.3,
                    type: "spring",
                    stiffness: 150
                  }}
                  whileHover={{ x: 5, scale: 1.02 }}
                >
                  <CardTitle className="text-3xl text-card-foreground">Our Technology</CardTitle>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -30, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 1, x: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 1.4,
                    type: "spring",
                    stiffness: 150
                  }}
                  whileHover={{ x: 5 }}
                >
                  <CardDescription className="text-base">Powered by advanced machine learning</CardDescription>
                </motion.div>
              </CardHeader>
            <CardContent className="pt-6">
              <motion.div 
                className="space-y-4 text-muted-foreground text-lg leading-relaxed"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.5 }}
              >
                <motion.p
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 1.6,
                    ease: [0.6, -0.05, 0.01, 0.99]
                  }}
                  whileHover={{ x: 5, scale: 1.01 }}
                >
                  Fuel Predictor utilizes state-of-the-art machine learning algorithms trained on extensive vehicle datasets. Our models analyze multiple factors including:
                </motion.p>
                <motion.ul 
                  className="list-disc list-inside space-y-2 ml-4"
                  variants={containerVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "visible"}
                >
                  {[
                    'Vehicle class and engine specifications',
                    'Transmission type and cylinder configuration',
                    'CO₂ ratings and fuel type',
                    'Historical consumption patterns'
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      variants={itemVariants}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 1.7 + index * 0.1 }}
                      whileHover={{ x: 10, scale: 1.05 }}
                      className="cursor-default"
                    >
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
                <motion.p
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 2.1,
                    ease: [0.6, -0.05, 0.01, 0.99]
                  }}
                  whileHover={{ x: 5, scale: 1.01 }}
                >
                  This comprehensive approach ensures that our predictions are not just estimates, but data-driven insights you can trust when making important vehicle decisions.
                </motion.p>
              </motion.div>
            </CardContent>
          </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutUs

