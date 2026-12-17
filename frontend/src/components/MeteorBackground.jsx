import React from 'react'
import { motion } from 'framer-motion'

function MeteorBackground() {
  // Generate random meteors with varied properties
  const meteors = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 1.2 + Math.random() * 2,
    size: 0.8 + Math.random() * 1.2, // Slightly larger for visibility
    angle: -55 + Math.random() * 50, // Varying angles for diagonal fall
    opacity: 0.7 + Math.random() * 0.3, // Higher opacity for better visibility
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
      {meteors.map((meteor) => {
        const tailLength = meteor.size * 150
        const tailWidth = meteor.size * 3
        const xOffset = Math.sin((meteor.angle * Math.PI) / 180) * 400
        
        return (
          <motion.div
            key={meteor.id}
            className="absolute"
            style={{
              left: `${meteor.left}%`,
              top: '-50px',
            }}
            initial={{
              opacity: 0,
              y: -100,
              x: 0,
            }}
            animate={{
              opacity: [0, meteor.opacity, meteor.opacity, 0],
              y: ['-10vh', '110vh'],
              x: [0, xOffset],
              rotate: meteor.angle,
            }}
            transition={{
              duration: meteor.duration,
              delay: meteor.delay,
              repeat: Infinity,
              repeatDelay: 1 + Math.random() * 3,
              ease: 'linear',
            }}
          >
            {/* Meteor head - bright orange/red point */}
            <div
              className="absolute rounded-full"
              style={{
                width: `${Math.max(meteor.size * 4, 3)}px`,
                height: `${Math.max(meteor.size * 4, 3)}px`,
                background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,200,0,1) 25%, rgba(255,140,0,1) 50%, rgba(255,69,0,1) 75%, rgba(255,0,0,0.9) 100%)',
                boxShadow: `0 0 ${meteor.size * 10}px rgba(255,165,0,1), 0 0 ${meteor.size * 20}px rgba(255,69,0,0.9), 0 0 ${meteor.size * 30}px rgba(255,0,0,0.6)`,
                top: 0,
                left: 0,
                transform: 'translate(-50%, -50%)',
                zIndex: 2,
              }}
            />
            
            {/* Meteor tail - red/orange gradient trail */}
            <div
              className="absolute"
              style={{
                width: `${tailWidth}px`,
                height: `${tailLength}px`,
                background: `linear-gradient(to bottom, 
                  rgba(255,255,255,${Math.min(meteor.opacity * 1.2, 1)}) 0%, 
                  rgba(255,200,0,${meteor.opacity * 1.0}) 8%, 
                  rgba(255,165,0,${meteor.opacity * 0.95}) 15%, 
                  rgba(255,140,0,${meteor.opacity * 0.85}) 30%, 
                  rgba(255,69,0,${meteor.opacity * 0.7}) 50%, 
                  rgba(255,0,0,${meteor.opacity * 0.4}) 75%, 
                  transparent 100%)`,
                top: `${meteor.size * 2}px`,
                left: '50%',
                transform: 'translateX(-50%)',
                filter: `blur(${Math.max(meteor.size * 1.5, 1)}px)`,
                zIndex: 1,
              }}
            />
            
            {/* Additional outer glow effect */}
            <div
              className="absolute"
              style={{
                width: `${tailWidth * 2.5}px`,
                height: `${tailLength}px`,
                background: `linear-gradient(to bottom, 
                  rgba(255,165,0,${meteor.opacity * 0.5}) 0%, 
                  rgba(255,69,0,${meteor.opacity * 0.4}) 20%, 
                  rgba(255,0,0,${meteor.opacity * 0.3}) 50%, 
                  transparent 100%)`,
                top: `${meteor.size * 2}px`,
                left: '50%',
                transform: 'translateX(-50%)',
                filter: `blur(${Math.max(meteor.size * 3, 2)}px)`,
                zIndex: 0,
              }}
            />
          </motion.div>
        )
      })}
    </div>
  )
}

export default MeteorBackground

