import { motion, useReducedMotion } from 'framer-motion'

interface ZodiacWheelProps {
  className?: string
}

export function ZodiacWheel({ className = '' }: ZodiacWheelProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.svg
        viewBox="0 0 500 500"
        className="h-full w-full"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <radialGradient id="wheelGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9200FF" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#6500D9" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#08060D" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="250" cy="250" r="240" fill="url(#wheelGlow)" />
        <circle
          cx="250"
          cy="250"
          r="228"
          fill="none"
          stroke="rgba(232, 196, 122, 0.26)"
          strokeWidth="0.9"
          strokeDasharray="4 6"
        />
        <circle
          cx="250"
          cy="250"
          r="198"
          fill="none"
          stroke="rgba(201, 167, 255, 0.22)"
          strokeWidth="0.9"
        />
        <circle
          cx="250"
          cy="250"
          r="152"
          fill="none"
          stroke="rgba(232, 196, 122, 0.2)"
          strokeWidth="0.8"
        />
        <circle
          cx="250"
          cy="250"
          r="92"
          fill="none"
          stroke="rgba(201, 167, 255, 0.18)"
          strokeWidth="0.7"
          strokeDasharray="2 5"
        />

        {/* 12 Zodiac House Spokes */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180
          const x1 = 250 + Math.cos(angle) * 92
          const y1 = 250 + Math.sin(angle) * 92
          const x2 = 250 + Math.cos(angle) * 228
          const y2 = 250 + Math.sin(angle) * 228
          const dotX = 250 + Math.cos(angle) * 198
          const dotY = 250 + Math.sin(angle) * 198
          return (
            <g key={i}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(232, 196, 122, 0.16)"
                strokeWidth="0.75"
              />
              <circle
                cx={dotX}
                cy={dotY}
                r="2.2"
                fill="rgba(232, 196, 122, 0.55)"
              />
            </g>
          )
        })}

        {/* Sacred Star Octagram */}
        <polygon
          points="250,115 285,215 385,250 285,285 250,385 215,285 115,250 215,215"
          fill="none"
          stroke="rgba(232, 196, 122, 0.24)"
          strokeWidth="0.8"
        />
      </motion.svg>
    </div>
  )
}
