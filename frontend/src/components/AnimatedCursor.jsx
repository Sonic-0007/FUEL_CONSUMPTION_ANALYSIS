import React, { useEffect, useState, useRef } from 'react'

function AnimatedCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [trailPosition, setTrailPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const animationFrameRef = useRef(null)

  // Only show cursor on desktop devices
  useEffect(() => {
    const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    setIsVisible(isDesktop)
  }, [])

  useEffect(() => {
    const updateCursor = (e) => {
      // Use requestAnimationFrame for smoother animation
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      
      animationFrameRef.current = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY })
        
        // Smooth trailing effect with easing
        setTrailPosition(prev => {
          const dx = e.clientX - prev.x
          const dy = e.clientY - prev.y
          return {
            x: prev.x + dx * 0.15, // Smooth trailing with 15% interpolation
            y: prev.y + dy * 0.15
          }
        })
      })
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    // Check for interactive elements
    const handleMouseOver = (e) => {
      const target = e.target
      const isInteractive = 
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.style.cursor === 'pointer' ||
        window.getComputedStyle(target).cursor === 'pointer'
      
      setIsHovering(isInteractive)
    }

    const handleMouseOut = () => setIsHovering(false)

    window.addEventListener('mousemove', updateCursor)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)

    return () => {
      window.removeEventListener('mousemove', updateCursor)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Trailing glow effect - follows behind cursor */}
      <div
        className="fixed pointer-events-none z-[9996]"
        style={{
          left: `${trailPosition.x}px`,
          top: `${trailPosition.y}px`,
          transform: 'translate(-50%, -50%)',
          willChange: 'transform',
        }}
      >
        <div
          className="rounded-full blur-2xl"
          style={{
            width: isHovering ? '60px' : '40px',
            height: isHovering ? '60px' : '40px',
            background: 'radial-gradient(circle, rgba(0, 14, 153, 0.15) 0%, rgba(74, 144, 226, 0.08) 40%, transparent 70%)',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
      </div>

      {/* Outer ring - smooth trailing */}
      <div
        className="fixed pointer-events-none z-[9997]"
        style={{
          left: `${trailPosition.x}px`,
          top: `${trailPosition.y}px`,
          transform: 'translate(-50%, -50%)',
          willChange: 'transform',
        }}
      >
        <div
          className={`rounded-full border-2 transition-all duration-500 ease-out ${
            isHovering
              ? 'border-[#000E99] scale-150'
              : 'border-[#000E99]/40 scale-100'
          }`}
          style={{
            width: isHovering ? '35px' : '25px',
            height: isHovering ? '35px' : '25px',
            boxShadow: isHovering
              ? '0 0 20px rgba(0, 14, 153, 0.4), 0 0 30px rgba(74, 144, 226, 0.3)'
              : '0 0 10px rgba(0, 14, 153, 0.3)',
          }}
        />
      </div>

      {/* Trailing dot - smooth animation */}
      <div
        className="fixed pointer-events-none z-[9998]"
        style={{
          left: `${trailPosition.x}px`,
          top: `${trailPosition.y}px`,
          transform: 'translate(-50%, -50%)',
          willChange: 'transform',
        }}
      >
        <div
          className="rounded-full bg-[#000E99]/40 blur-sm transition-all duration-500 ease-out"
          style={{
            width: isHovering ? '25px' : '15px',
            height: isHovering ? '25px' : '15px',
          }}
        />
      </div>

      {/* Main cursor dot - follows mouse directly */}
      <div
        className="fixed pointer-events-none z-[9999]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
          willChange: 'transform',
        }}
      >
        <div
          className={`rounded-full bg-gradient-to-r from-[#000E99] to-[#4A90E2] transition-all duration-300 ease-out ${
            isHovering ? 'scale-150' : isClicking ? 'scale-75' : 'scale-100'
          }`}
          style={{
            width: isHovering ? '12px' : isClicking ? '6px' : '10px',
            height: isHovering ? '12px' : isClicking ? '6px' : '10px',
            boxShadow: isHovering
              ? '0 0 12px rgba(0, 14, 153, 0.6), 0 0 25px rgba(74, 144, 226, 0.4)'
              : '0 0 8px rgba(0, 14, 153, 0.4)',
          }}
        />
      </div>
    </>
  )
}

export default AnimatedCursor

