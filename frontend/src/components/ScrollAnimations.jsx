import { useEffect } from 'react'

function ScrollAnimations() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Add the animation class if it's not already animated
          if (!entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated')
          }
        }
      })
    }, observerOptions)

    // Function to observe elements
    const observeElements = () => {
      const elements = document.querySelectorAll('.scroll-animate, .scroll-animate-fade')
      elements.forEach((el) => {
        if (!el.classList.contains('animated')) {
          observer.observe(el)
        }
      })
    }

    // Initial observation
    observeElements()

    // Re-observe on route changes (for SPA)
    const interval = setInterval(observeElements, 1000)

    return () => {
      clearInterval(interval)
      const elements = document.querySelectorAll('.scroll-animate, .scroll-animate-fade')
      elements.forEach((el) => observer.unobserve(el))
    }
  }, [])

  return null
}

export default ScrollAnimations

