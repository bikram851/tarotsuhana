import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Info, Quote } from 'lucide-react'
import { GlassCard } from '../components/GlassCard'
import { MagneticButton } from '../components/MagneticButton'
import { SectionHeader } from '../components/SectionHeader'
import { TESTIMONIALS_DATA } from '../config/testimonialsData'
import { cardRevealVariant, staggerContainer } from '../utils/animations'

export function SuccessStoriesPage() {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!trackRef.current) return
    const amount = direction === 'left' ? -380 : 380
    trackRef.current.scrollBy({ left: amount, behavior: 'smooth' })
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8">
      <SectionHeader
        eyebrow="Success Stories"
        title="Stories of Clarity, Trust & Transformation"
        subtitle="Reflections on how personal Tarot guidance supports calm decision-making, emotional clarity, and self-discovery."
      />

      {/* Transparent Sample Placeholder Notice */}
      <div className="mx-auto mt-8 max-w-2xl">
        <div className="glass-pill flex items-start gap-3 rounded-2xl px-4 py-3 text-xs font-light text-[#C9A7FF]/85">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C47A]" />
          <p>
            <strong>Sample Layout Placeholders:</strong> These story cards use
            clearly labeled sample placeholders in an editable data file (
            <code>src/config/testimonialsData.ts</code>) until Shahana adds
            verified client feedback.
          </p>
        </div>
      </div>

      {/* Horizontal Scroll Controls */}
      <div className="mt-10 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => scrollByAmount('left')}
          aria-label="Scroll stories left"
          className="glass-pill flex h-10 w-10 items-center justify-center rounded-full text-[#F5F2FA] transition-colors hover:border-[#E8C47A]/50"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollByAmount('right')}
          aria-label="Scroll stories right"
          className="glass-pill flex h-10 w-10 items-center justify-center rounded-full text-[#F5F2FA] transition-colors hover:border-[#E8C47A]/50"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Smooth Horizontal Scrolling Stories */}
      <motion.div
        ref={trackRef}
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6"
      >
        {TESTIMONIALS_DATA.map((story) => (
          <motion.div
            key={story.id}
            variants={cardRevealVariant}
            className="w-[85vw] shrink-0 snap-start sm:w-[380px]"
          >
            <GlassCard tilt className="flex h-full flex-col justify-between p-7">
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-6 w-6 text-[#E8C47A]/70" />
                  {story.isSamplePlaceholder && (
                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] tracking-wider text-[#C9A7FF]/70 uppercase">
                      Sample Placeholder
                    </span>
                  )}
                </div>
                <p className="mt-5 text-base font-light leading-relaxed text-[#F5F2FA]/90">
                  “{story.quote}”
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3.5 border-t border-white/10 pt-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8C47A]/40 bg-[#190725] text-xs font-normal tracking-wider text-[#E8C47A]">
                  {story.clientInitials}
                </div>
                <div>
                  <p className="text-sm font-normal text-[#F5F2FA]">
                    {story.clientLabel}
                  </p>
                  <p className="text-xs font-light text-[#C9A7FF]/75">
                    {story.readingType}
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-10 text-center">
        <MagneticButton to="/book" variant="primary">
          Begin Your Own Reading
        </MagneticButton>
      </div>
    </div>
  )
}
