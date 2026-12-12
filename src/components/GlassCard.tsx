import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  tilt?: boolean
}

export function GlassCard({
  children,
  className = '',
  tilt = false,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [coords, setCoords] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })
  const [hovered, setHovered] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tilt || prefersReducedMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setCoords({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 8,
      gx: px * 100,
      gy: py * 100,
    })
  }

  const handleMouseLeave = () => {
    setHovered(false)
    setCoords({ rx: 0, ry: 0, gx: 50, gy: 50 })
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        tilt && !prefersReducedMotion
          ? {
              rotateX: coords.rx,
              rotateY: coords.ry,
              y: hovered ? -6 : 0,
            }
          : undefined
      }
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      style={tilt ? { transformPerspective: 1000 } : undefined}
      className={`glass-surface relative overflow-hidden transition-colors duration-300 hover:border-[#F000D8]/40 ${className}`}
    >
      {tilt && hovered && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(420px circle at ${coords.gx}% ${coords.gy}%, rgba(240,0,216,0.16), rgba(166,77,255,0.12) 42%, transparent 68%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  )
}
