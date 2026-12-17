import React, { useRef } from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { heroSlides } from '@/data/constants'
import { motion, useInView } from 'framer-motion'

function Hero() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section 
      id="home" 
      ref={ref}
      className="relative w-full py-4 md:py-4 lg:py-4 bg-gradient-to-b from-background via-background to-muted/20"
      style={{ zIndex: 10 }}
    >
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-full"
        >
          <Carousel className="w-full">
            <CarouselContent>
              {heroSlides.map((slide, index) => (
                <CarouselItem key={slide.id}>
                  <motion.div 
                    className="relative h-[400px] md:h-[500px] w-full rounded-xl overflow-hidden border-2 border-border shadow-2xl"
                    initial={{ opacity: 0, scale: 0.7, rotateY: -30, y: 100 }}
                    animate={isInView ? { opacity: 1, scale: 1, rotateY: 0, y: 0 } : { opacity: 1, scale: 1, rotateY: 0, y: 0 }}
                    transition={{ 
                      duration: 1, 
                      delay: index * 0.2,
                      ease: [0.6, -0.05, 0.01, 0.99],
                      type: "spring",
                      stiffness: 100
                    }}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${slide.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
                      <motion.h1 
                        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-2xl"
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                        transition={{ duration: 0.8, delay: 0.3 + index * 0.2 }}
                      >
                        {slide.title}
                      </motion.h1>
                      <motion.p 
                        className="text-lg md:text-xl max-w-2xl text-white/95 drop-shadow-lg"
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                        transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
                      >
                        {slide.description}
                      </motion.p>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div>
              <CarouselPrevious className="left-4 bg-card/90 hover:bg-card border-2 border-border text-foreground transition-colors duration-300" />
            </div>
            <div>
              <CarouselNext className="right-4 bg-card/90 hover:bg-card border-2 border-border text-foreground transition-colors duration-300" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero

