import { useEffect, useRef, useState } from 'react'

export default function ScrollReveal({ 
  children, 
  direction = 'up',
  delay = 0,
  duration = 600,
  threshold = 0.1,
  className = ''
}) {
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsVisible(true)
            }, delay)
          }
        })
      },
      {
        threshold,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    const element = elementRef.current
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [delay, threshold])

  const getInitialTransform = () => {
    switch (direction) {
      case 'up': return 'translateY(60px)'
      case 'down': return 'translateY(-60px)'
      case 'left': return 'translateX(60px)'
      case 'right': return 'translateX(-60px)'
      case 'scale': return 'scale(0.8)'
      default: return 'translateY(60px)'
    }
  }

  const getVisibleTransform = () => {
    switch (direction) {
      case 'scale': return 'scale(1)'
      default: return 'translateX(0) translateY(0)'
    }
  }

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? getVisibleTransform() : getInitialTransform(),
        transition: `all ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
      }}
    >
      {children}
    </div>
  )
}