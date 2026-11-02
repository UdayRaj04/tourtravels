import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  // Track raw mouse positions
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Silky smooth spring physics for the outer ring & ambient aura
  const springConfig = { damping: 25, stiffness: 350, mass: 0.5 }
  const smoothX = useSpring(mouseX, springConfig)
  const smoothY = useSpring(mouseY, springConfig)

  useEffect(() => {
    // Detect touch / coarse pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true)
      return
    }

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!isVisible) setIsVisible(true)

      // Check if hovering over clickable / interactive elements
      const target = e.target
      if (target) {
        const interactive = target.closest(
          'a, button, input, select, textarea, [role="button"], .cursor-pointer, summary'
        )
        setIsPointer(!!interactive)
      }
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [mouseX, mouseY, isVisible])

  // Don't render cursor on mobile/touch screens
  if (isTouchDevice) return null

  return (
    <>
      {/* ── Soft Ambient Background Glow Follower ── */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-0 hidden lg:block rounded-full opacity-35 blur-[90px]"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          width: isPointer ? 420 : 320,
          height: isPointer ? 420 : 320,
          background:
            'radial-gradient(circle, rgba(255,173,19,0.18) 0%, rgba(244,124,32,0.12) 40%, rgba(19,43,104,0) 70%)',
          transition: 'width 0.3s ease, height 0.3s ease, opacity 0.3s ease',
        }}
        aria-hidden="true"
      />

      {/* ── Outer Interactive Ring ── */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full border border-[#ffad13]/80"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          width: isPointer ? 44 : 26,
          height: isPointer ? 44 : 26,
          backgroundColor: isPointer ? 'rgba(255, 173, 19, 0.12)' : 'rgba(244, 124, 32, 0.04)',
          boxShadow: isPointer
            ? '0 0 20px rgba(255, 173, 19, 0.45), inset 0 0 10px rgba(244, 124, 32, 0.25)'
            : '0 0 10px rgba(255, 173, 19, 0.2)',
          opacity: isVisible ? 1 : 0,
          transition:
            'width 0.22s cubic-bezier(0.16, 1, 0.3, 1), height 0.22s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease, opacity 0.2s ease, border-color 0.2s ease',
        }}
        aria-hidden="true"
      />

      {/* ── Inner High-Precision Glowing Dot ── */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[10000] rounded-full bg-[#f47c20]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          width: isPointer ? 6 : 5,
          height: isPointer ? 6 : 5,
          boxShadow: '0 0 8px #ffad13, 0 0 14px #f47c20',
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.15s ease, transform 0.15s ease',
        }}
        aria-hidden="true"
      />
    </>
  )
}
