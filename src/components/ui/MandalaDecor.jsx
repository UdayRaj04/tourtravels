/**
 * Decorative SVG mandala / dharma-chakra pattern.
 * Rendered behind hero content or section headers.
 *
 * Props:
 *   size    – pixel size (default 320)
 *   opacity – CSS opacity (default 0.08)
 *   className – extra Tailwind classes
 */
export default function MandalaDecor({ size = 320, opacity = 0.08, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      style={{ opacity }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle cx="100" cy="100" r="96" fill="none" stroke="#ffad13" strokeWidth="1" />
      <circle cx="100" cy="100" r="86" fill="none" stroke="#ffad13" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="60" fill="none" stroke="#ffad13" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="36" fill="none" stroke="#ffad13" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="16" fill="none" stroke="#ffad13" strokeWidth="1" />

      {/* 24 spokes */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 360) / 24
        const rad   = (angle * Math.PI) / 180
        const x1    = 100 + 16 * Math.cos(rad)
        const y1    = 100 + 16 * Math.sin(rad)
        const x2    = 100 + 86 * Math.cos(rad)
        const y2    = 100 + 86 * Math.sin(rad)
        return (
          <line
            key={i}
            x1={x1} y1={y1}
            x2={x2} y2={y2}
            stroke="#ffad13"
            strokeWidth="0.5"
          />
        )
      })}

      {/* 12 petal shapes on the 60-radius ring */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 360) / 12
        const rad   = (angle * Math.PI) / 180
        const cx    = 100 + 60 * Math.cos(rad)
        const cy    = 100 + 60 * Math.sin(rad)
        return (
          <circle
            key={i}
            cx={cx} cy={cy} r="5"
            fill="none"
            stroke="#ffad13"
            strokeWidth="0.8"
          />
        )
      })}

      {/* Centre dot */}
      <circle cx="100" cy="100" r="4" fill="#ffad13" opacity="0.6" />
    </svg>
  )
}
