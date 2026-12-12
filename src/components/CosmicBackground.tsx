import { motion, useReducedMotion } from 'framer-motion'

const STARS = [
  { id: 1, top: '12%', left: '8%', size: 2.5, delay: 0 },
  { id: 2, top: '24%', left: '84%', size: 3, delay: 1.2 },
  { id: 3, top: '38%', left: '16%', size: 2, delay: 0.6 },
  { id: 4, top: '52%', left: '91%', size: 2.5, delay: 1.8 },
  { id: 5, top: '68%', left: '12%', size: 3, delay: 0.9 },
  { id: 6, top: '76%', left: '78%', size: 2, delay: 2.1 },
  { id: 7, top: '18%', left: '48%', size: 2.5, delay: 1.5 },
  { id: 8, top: '86%', left: '34%', size: 2.5, delay: 0.4 },
  { id: 9, top: '44%', left: '64%', size: 2, delay: 2.4 },
  { id: 10, top: '9%', left: '71%', size: 2.5, delay: 1.1 },
]

export function CosmicBackground() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-[#1A0D33] via-[#150A29] to-[#110722]"
    >
      {/* Top-right luminous royal violet ambient glow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.55, 0.75, 0.55], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -right-28 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(146,0,255,0.48)_0%,rgba(101,0,217,0.28)_48%,transparent_72%)] blur-3xl"
      />

      {/* Center-top soft lavender & champagne radiance */}
      <div className="absolute -top-24 left-1/4 h-[460px] w-[660px] rounded-full bg-[radial-gradient(circle,rgba(201,167,255,0.22)_0%,rgba(232,196,122,0.12)_45%,transparent_72%)] blur-3xl" />

      {/* Mid-left bright amethyst + subtle magenta radial aura */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.42, 0.62, 0.42], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-[34%] -left-44 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(240,0,216,0.16)_0%,rgba(166,77,255,0.28)_38%,rgba(101,0,217,0.2)_60%,transparent_75%)] blur-3xl"
      />

      {/* Bottom champagne gold + violet warm horizon */}
      <div className="absolute -bottom-44 left-1/3 h-[460px] w-[660px] rounded-full bg-[radial-gradient(circle,rgba(243,211,138,0.18)_0%,rgba(146,0,255,0.24)_45%,transparent_72%)] blur-3xl" />

      {/* Luminous cosmic starfield */}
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
                : { opacity: [0.45, 1, 0.45], y: [0, -6, 0] }
            }
            transition={{
              duration: 5 + (star.id % 3),
              repeat: Infinity,
              delay: star.delay,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-[#F3D38A] shadow-[0_0_12px_rgba(243,211,138,0.9)]"
          />
        ))}
      </div>
    </div>
  )
}
