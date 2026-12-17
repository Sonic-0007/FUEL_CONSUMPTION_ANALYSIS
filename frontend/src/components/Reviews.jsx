import React, { useRef } from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { reviews } from '@/data/constants'
import { Star } from 'lucide-react'
import { motion, useInView } from 'framer-motion'

function Reviews() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="reviews" ref={ref} className="relative py-12 md:py-24 bg-muted/10" style={{ zIndex: 10 }}>
      <div className="container px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            duration: 0.8, 
            ease: [0.6, -0.05, 0.01, 0.99],
            type: "spring",
            stiffness: 100
          }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            What Our Users Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Read reviews from users who have used our fuel consumption prediction tool
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.8 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            duration: 1, 
            delay: 0.2,
            ease: [0.6, -0.05, 0.01, 0.99],
            type: "spring",
            stiffness: 80
          }}
        >
          <Carousel className="w-full max-w-6xl mx-auto">
            <CarouselContent className="-ml-2 md:-ml-4">
              {reviews.map((review, index) => (
                <CarouselItem key={review.id} className="pl-2 md:pl-4 md:basis-1/3">
                  <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.8, rotateX: -20 }}
                    animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : { opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: index * 0.15,
                      ease: [0.6, -0.05, 0.01, 0.99],
                      type: "spring",
                      stiffness: 100
                    }}
                    whileHover={{ y: -12, scale: 1.05, rotateY: 5, z: 50 }}
                    className="h-full"
                  >
                    <Card className="h-full hover:shadow-xl transition-all border-2 hover:border-primary/30 bg-card">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg">{review.name}</CardTitle>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'fill-muted text-muted-foreground/20'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <CardDescription className="text-primary/80">{review.vehicle}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">{review.comment}</p>
                  </CardContent>
                </Card>
                  </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <CarouselPrevious className="bg-card border-2 border-border hover:bg-muted text-foreground transition-all duration-300" />
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <CarouselNext className="bg-card border-2 border-border hover:bg-muted text-foreground transition-all duration-300" />
          </motion.div>
        </Carousel>
        </motion.div>
      </div>
    </section>
  )
}

export default Reviews

