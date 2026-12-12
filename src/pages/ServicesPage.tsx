import { motion } from 'framer-motion'
import { ArrowRight, Check, Clock } from 'lucide-react'
import { GlassCard } from '../components/GlassCard'
import { MagneticButton } from '../components/MagneticButton'
import { SectionHeader } from '../components/SectionHeader'
import { TarotCardArtwork } from '../components/TarotCardVisual'
import { TAROT_SERVICES } from '../config/servicesData'
import { cardRevealVariant, staggerContainer } from '../utils/animations'

export function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8">
      <SectionHeader
        eyebrow="Tarot Services"
        title="Personal Tarot Readings"
        subtitle="Each session is conducted one-on-one with Shahana—combining 6 years of intuitive craft with grounded, actionable clarity."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
      >
        {TAROT_SERVICES.map((service) => (
          <motion.div key={service.id} variants={cardRevealVariant}>
            <GlassCard tilt className="flex h-full flex-col p-6">
              <div className="mb-5 h-48 w-full">
                <TarotCardArtwork
                  arcana={service.cardArcana}
                  title={service.cardTitle}
                  roman={service.cardRoman}
                  compact
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-light text-[#C9A7FF]/80">
                  <Clock className="h-3.5 w-3.5 text-[#E8C47A]" />
                  {service.duration}
                </span>
                <span className="rounded-full border border-[#E8C47A]/35 bg-[#E8C47A]/10 px-3 py-0.5 text-xs font-normal text-[#E8C47A]">
                  {service.price}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-light text-[#F5F2FA]">
                {service.title}
              </h3>
              <p className="mt-1 text-xs tracking-wider text-[#C9A7FF]/65 uppercase">
                {service.subtitle}
              </p>

              <p className="mt-3 text-sm font-light leading-relaxed text-[#C9A7FF]/85">
                {service.description}
              </p>

              <ul className="mt-4 flex-1 space-y-2 border-t border-white/10 pt-4">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs font-light text-[#F5F2FA]/80"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E8C47A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <MagneticButton
                  to={`/book?service=${service.id}`}
                  variant="primary"
                  className="w-full"
                >
                  Book Now
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
