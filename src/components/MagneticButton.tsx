import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'

interface MagneticButtonProps {
  children: React.ReactNode
  to?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}

export function MagneticButton({
  children,
  to,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const prefersReducedMotion = useReducedMotion()

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.16
    const y = (e.clientY - rect.top - rect.height / 2) * 0.16
    setOffset({ x, y })
  }

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 })

  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-normal tracking-wide transition-all duration-300 cursor-pointer select-none'

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#6500D9] via-[#9200FF] to-[#9200FF] text-[#F5F2FA] border border-[#C9A7FF]/35 shadow-[0_10px_30px_-8px_rgba(146,0,255,0.65)] hover:from-[#7A1FFF] hover:via-[#B814FF] hover:to-[#F000D8] hover:border-[#F000D8]/60 hover:shadow-[0_14px_40px_-4px_rgba(240,0,216,0.58)]',
    secondary:
      'glass-pill text-[#F5F2FA] hover:border-[#F000D8]/55 hover:bg-white/14 hover:shadow-[0_10px_30px_-6px_rgba(240,0,216,0.38)]',
    ghost:
      'text-[#E5D4FF] hover:text-white border border-transparent hover:border-[#F000D8]/35 hover:bg-[#F000D8]/10',
  }[variant]

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={prefersReducedMotion ? undefined : { x: offset.x, y: offset.y }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className="inline-block"
    >
      {to ? (
        <Link to={to} className={`${baseStyles} ${variantStyles} ${className}`}>
          {children}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={`${baseStyles} ${variantStyles} ${
            disabled ? 'opacity-50 cursor-not-allowed' : ''
          } ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  )

  return content
}
