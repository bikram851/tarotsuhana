import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export type ArcanaKind =
  | 'lovers'
  | 'chariot'
  | 'hermit'
  | 'wheel'
  | 'star'
  | 'moon'

interface TarotCardArtworkProps {
  arcana: ArcanaKind
  title: string
  roman: string
  compact?: boolean
}

function ArcanaSymbol({ arcana }: { arcana: ArcanaKind }) {
  switch (arcana) {
    case 'lovers':
      return (
        <g stroke="#E8C47A" strokeWidth="1.2" fill="none">
          <circle cx="50" cy="40" r="14" strokeOpacity="0.9" />
          <circle cx="70" cy="40" r="14" stroke="#C9A7FF" strokeOpacity="0.85" />
          <path d="M60 62 L66 72 L60 82 L54 72 Z" fill="rgba(232,196,122,0.22)" />
          <line x1="60" y1="18" x2="60" y2="24" />
          <line x1="60" y1="88" x2="60" y2="96" />
        </g>
      )
    case 'chariot':
      return (
        <g stroke="#E8C47A" strokeWidth="1.2" fill="none">
          <polygon points="60,22 86,68 34,68" strokeOpacity="0.9" />
          <circle cx="42" cy="76" r="10" stroke="#C9A7FF" />
          <circle cx="78" cy="76" r="10" stroke="#C9A7FF" />
          <circle cx="60" cy="48" r="6" fill="rgba(232,196,122,0.25)" />
        </g>
      )
    case 'hermit':
      return (
        <g stroke="#E8C47A" strokeWidth="1.2" fill="none">
          <polygon points="60,22 76,54 60,86 44,54" fill="rgba(232,196,122,0.12)" />
          <circle cx="60" cy="54" r="6" fill="#E8C47A" fillOpacity="0.85" />
          <line x1="60" y1="14" x2="60" y2="20" />
          <line x1="36" y1="54" x2="28" y2="54" stroke="#C9A7FF" />
          <line x1="84" y1="54" x2="92" y2="54" stroke="#C9A7FF" />
        </g>
      )
    case 'wheel':
      return (
        <g stroke="#E8C47A" strokeWidth="1.2" fill="none">
          <circle cx="60" cy="56" r="24" />
          <circle cx="60" cy="56" r="12" stroke="#C9A7FF" />
          <line x1="60" y1="28" x2="60" y2="84" />
          <line x1="32" y1="56" x2="88" y2="56" />
          <line x1="40" y1="36" x2="80" y2="76" strokeOpacity="0.65" />
          <line x1="80" y1="36" x2="40" y2="76" strokeOpacity="0.65" />
        </g>
      )
    case 'star':
      return (
        <g stroke="#E8C47A" strokeWidth="1.2" fill="none">
          <polygon
            points="60,22 66,46 90,52 66,58 60,82 54,58 30,52 54,46"
            fill="rgba(232,196,122,0.18)"
          />
          <circle cx="36" cy="30" r="2" fill="#C9A7FF" stroke="none" />
          <circle cx="84" cy="30" r="2" fill="#C9A7FF" stroke="none" />
          <circle cx="36" cy="76" r="2" fill="#C9A7FF" stroke="none" />
          <circle cx="84" cy="76" r="2" fill="#C9A7FF" stroke="none" />
        </g>
      )
    case 'moon':
      return (
        <g stroke="#E8C47A" strokeWidth="1.2" fill="none">
          <path
            d="M68 28 A26 26 0 1 0 68 84 A20 20 0 1 1 68 28 Z"
            fill="rgba(232,196,122,0.18)"
          />
          <circle cx="76" cy="44" r="2.2" fill="#C9A7FF" stroke="none" />
          <circle cx="84" cy="62" r="1.5" fill="#E8C47A" stroke="none" />
        </g>
      )
  }
}

export function TarotCardArtwork({
  arcana,
  title,
  roman,
  compact = false,
}: TarotCardArtworkProps) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#F3D38A]/55 bg-gradient-to-b from-[#2B154D]/95 via-[#1C0D36] to-[#120824] ${
        compact ? 'p-3.5' : 'p-5'
      } shadow-[0_24px_60px_rgba(12,5,28,0.65),inset_0_0_32px_rgba(166,77,255,0.28)] transition-all duration-300 group-hover:border-[#F000D8]/65 group-hover:shadow-[0_24px_64px_rgba(240,0,216,0.28),inset_0_0_36px_rgba(240,0,216,0.2)]`}
    >
      {/* Inner gilded frame */}
      <div className="pointer-events-none absolute inset-2.5 rounded-[14px] border border-[#F3D38A]/30" />

      <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.26em] text-[#E8C47A]/85 uppercase">
        <span>{roman}</span>
        <span>SUHANA</span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center">
        <svg viewBox="0 0 120 110" className={compact ? 'h-24 w-24' : 'h-36 w-36'}>
          <circle
            cx="60"
            cy="55"
            r="44"
            fill="none"
            stroke="rgba(201,167,255,0.18)"
            strokeWidth="0.7"
            strokeDasharray="3 4"
          />
          <ArcanaSymbol arcana={arcana} />
        </svg>
      </div>

      <div className="relative z-10 text-center">
        <p className="text-[11px] font-light tracking-[0.24em] text-[#F5F2FA]/90 uppercase">
          {title}
        </p>
      </div>
    </div>
  )
}

interface InteractiveTarotCardProps {
  arcana: ArcanaKind
  title: string
  roman: string
  message: string
  className?: string
}

export function InteractiveTarotCard({
  arcana,
  title,
  roman,
  message,
  className = '',
}: InteractiveTarotCardProps) {
  const [flipped, setFlipped] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  return (
    <button
      type="button"
      onClick={() => setFlipped((prev) => !prev)}
      aria-label={`Flip tarot card ${title}`}
      className={`perspective-1200 group relative cursor-pointer text-left focus:outline-none ${className}`}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        whileHover={
          prefersReducedMotion ? undefined : { y: -8, rotateX: 3, scale: 1.02 }
        }
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="preserve-3d relative h-full w-full"
      >
        {/* Front Face */}
        <div
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          className="backface-hidden absolute inset-0"
        >
          <TarotCardArtwork arcana={arcana} title={title} roman={roman} />
          <span className="pointer-events-none absolute bottom-2 right-3 text-[9px] tracking-[0.18em] text-[#E5D4FF]/75 uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Tap to reveal
          </span>
        </div>

        {/* Back Face (Card Insight) */}
        <div
          style={{
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#F3D38A]/65 bg-gradient-to-b from-[#2E1652] via-[#1E0D3A] to-[#130826] p-5 shadow-[0_24px_60px_rgba(10,4,22,0.85),0_0_36px_rgba(240,0,216,0.22),inset_0_0_24px_rgba(166,77,255,0.2)]"
        >
          <div className="pointer-events-none absolute inset-2.5 rounded-[14px] border border-[#F3D38A]/25" />

          <div className="relative z-10 flex items-center justify-between text-[10px] font-medium tracking-[0.22em] text-[#F3D38A] uppercase">
            <span>{roman}</span>
            <span>Insight</span>
          </div>

          <div className="relative z-10 my-auto">
            <h4 className="mb-2.5 text-lg font-normal tracking-wide text-white">
              {title}
            </h4>
            <p className="text-[13px] font-normal leading-relaxed text-[#F3EAFF]">
              {message}
            </p>
          </div>

          <span className="relative z-10 text-[10px] font-medium tracking-[0.2em] text-[#F3D38A]/90 uppercase">
            Tap to flip back
          </span>
        </div>
      </motion.div>
    </button>
  )
}
