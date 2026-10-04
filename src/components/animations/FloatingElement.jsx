import { useEffect, useState } from 'react'

export default function FloatingElement({ 
  children, 
  intensity = 10, 
  duration = 3000,
  className = '',
  delay = 0 
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const startTime = Date.now() + delay
    let animationFrame

    const animate = () => {
      const elapsed = Date.now() - startTime
      if (elapsed > 0) {
        const x = Math.sin(elapsed / duration * Math.PI * 2) * intensity
        const y = Math.cos(elapsed / duration * Math.PI * 2) * intensity * 0.5
        setOffset({ x, y })
      }
      animationFrame = requestAnimationFrame(animate)
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [intensity, duration, delay])

  return (
    <div
      className={className}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: 'transform 0.1s ease-out'
      }}
    >
      {children}
    </div>
  )
}