import { useEffect, useRef, useState } from 'react'

/**
 * Animated count-up number displayed when element enters viewport.
 *
 * Props:
 *   value   – string like "500+" or "4.9★"
 *   label   – string description below the number
 *   duration – animation duration in ms (default 1800)
 */
export default function StatCounter({ value, label, duration = 1800 }) {
  const ref        = useRef(null)
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)

  // Extract numeric part and suffix (e.g. "500" and "+", "4.9" and "★")
  const numeric = parseFloat(value.replace(/[^0-9.]/g, '')) || 0
  const suffix  = value.replace(/[0-9.]/g, '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
        }
      },
      { threshold: 0.4 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return

    const steps    = 60
    const stepTime = duration / steps
    const increment = numeric / steps
    let current = 0
    let frame = 0

    const timer = setInterval(() => {
      frame++
      current = Math.min(current + increment, numeric)
      // Show one decimal if original value has it
      setCount(value.includes('.') ? parseFloat(current.toFixed(1)) : Math.round(current))
      if (frame >= steps) clearInterval(timer)
    }, stepTime)

    return () => clearInterval(timer)
  }, [started, numeric, duration, value])

  return (
    <div ref={ref} className="text-center">
      <p
        className="text-4xl lg:text-5xl font-bold text-white leading-none mb-2"
        style={{ fontFamily: 'Cinzel, serif' }}
      >
        {count}
        <span className="text-[#ffad13]">{suffix}</span>
      </p>
      <p className="text-white/60 text-sm font-medium uppercase tracking-wider">{label}</p>
    </div>
  )
}
