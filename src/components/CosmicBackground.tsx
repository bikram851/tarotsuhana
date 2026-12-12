import { motion, useReducedMotion } from 'framer-motion'

const STARS = [
  { id: 1, top: '12%', left: '8%', size: 2, delay: 0 },
  { id: 2, top: '24%', left: '84%', size: 2.5, delay: 1.2 },
  { id: 3, top: '38%', left: '16%', size: 1.5, delay: 0.6 },
  { id: 4, top: '52%', left: '91%', size: 2, delay: 1.8 },
  { id: 5, top: '68%', left: '12%', size: 2.5, delay: 0.9 },
  { id: 6, top: '76%', left: '78%', size: 1.5, delay: 2.1 },
  { id: 7, top: '18%', left: '48%', size: 2, delay: 1.5 },
  { id: 8, top: '86%', left: '34%', size: 2, delay: 0.4 },
  { id: 9, top: '44%', left: '64%', size: 1.5, delay: 2.4 },
  { id: 10, top: '9%', left: '71%', size: 2, delay: 1.1 },
]

export function CosmicBackground() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#08060D]"
    >
      {/* Top-right royal violet ambient glow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.32, 0.48, 0.32], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-44 -right-32 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(101,0,217,0.38)_0%,rgba(25,7,37,0.22)_48%,transparent_72%)] blur-3xl"
      />

      {/* Mid-left midnight purple radial aura */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.24, 0.38, 0.24], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-[36%] -left-48 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(146,0,255,0.22)_0%,rgba(25,7,37,0.28)_45%,transparent_75%)] blur-3xl"
      />

      {/* Bottom champagne gold + violet subtle horizon */}
      <div className="absolute -bottom-48 left-1/3 h-[420px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(232,196,122,0.08)_0%,rgba(101,0,217,0.16)_45%,transparent_72%)] blur-3xl" />

      {/* Subtle cosmic starfield (hidden extra particles on very small viewports) */}
      <div className="hidden sm:block">
        {STARS.map((star) => (
          <motion.span
            key={star.id}
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
            }}
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.25, 0.9, 0.25], y: [0, -6, 0] }
            }
            transition={{
              duration: 5 + (star.id % 3),
              repeat: Infinity,
              delay: star.delay,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-[#E8C47A]/80 shadow-[0_0_8px_rgba(232,196,122,0.65)]"
          />
        ))}
      </div>
    </div>
  )
}
