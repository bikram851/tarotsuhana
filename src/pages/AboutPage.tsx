import { motion } from 'framer-motion'
import { HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react'
import shahanaPortrait from '../assets/shahana-portrait.jpg'
import { GlassCard } from '../components/GlassCard'
import { MagneticButton } from '../components/MagneticButton'
import { SectionHeader } from '../components/SectionHeader'
import { EXPERIENCE_DATA } from '../config/experienceData'
import { fadeUpVariant, staggerContainer } from '../utils/animations'

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8">
      <SectionHeader
        eyebrow="About Shahana"
        title="Meet Shahana"
        subtitle="Six years of dedicated Tarot practice—bridging intuition, empathy, and grounded spiritual perspective."
      />

      {/* Split-Screen Editorial Layout */}
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:col-span-5"
        >
          <GlassCard className="p-3">
            <div className="relative overflow-hidden rounded-[18px]">
              <img
                src={shahanaPortrait}
                alt="Shahana — Professional Tarot Reader"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08060D]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-xs tracking-[0.22em] text-[#E8C47A] uppercase">
                    Professional Tarot Reader
                  </p>
                  <p className="mt-1 text-2xl font-extralight text-[#F5F2FA]">
                    Shahana
                  </p>
                </div>
                <div className="glass-pill rounded-2xl px-4 py-2 text-center">
                  <p className="text-xl font-light text-[#E8C47A]">6+</p>
                  <p className="text-[10px] tracking-widest text-[#C9A7FF]/80 uppercase">
                    Years
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6 lg:col-span-7"
        >
          <motion.div variants={fadeUpVariant}>
            <GlassCard className="p-7 sm:p-9">
              <p className="text-lg font-light leading-relaxed text-[#F5F2FA]/95 sm:text-xl">
                With 6 years of experience in Tarot Reading, Shahana believes every
                individual deserves clarity, understanding and a space to explore
                life&apos;s questions. Through thoughtful tarot guidance, she helps
                people reflect on their journeys, relationships, career paths and
                personal growth.
              </p>
              <p className="mt-4 text-base font-light leading-relaxed text-[#C9A7FF]/80">
                Every consultation is approached with quiet presence, deep respect
                for your free will, and an unwavering commitment to emotional safety.
                Rather than offering rigid predictions, Shahana translates the
                symbolism of the cards into clear, compassionate insight you can
                actually apply.
              </p>
            </GlassCard>
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            className="grid gap-4 sm:grid-cols-3"
          >
            <GlassCard className="p-5">
              <Sparkles className="h-5 w-5 text-[#E8C47A]" />
              <h3 className="mt-3 text-base font-normal text-[#F5F2FA]">
                Personal Philosophy
              </h3>
              <p className="mt-1.5 text-xs font-light leading-relaxed text-[#C9A7FF]/80">
                Tarot illuminates possibilities; you remain the author of your path.
              </p>
            </GlassCard>

            <GlassCard className="p-5">
              <HeartHandshake className="h-5 w-5 text-[#E8C47A]" />
              <h3 className="mt-3 text-base font-normal text-[#F5F2FA]">
                Consultation Style
              </h3>
              <p className="mt-1.5 text-xs font-light leading-relaxed text-[#C9A7FF]/80">
                Warm, unhurried, conversational, and deeply attentive to your context.
              </p>
            </GlassCard>

            <GlassCard className="p-5">
              <ShieldCheck className="h-5 w-5 text-[#E8C47A]" />
              <h3 className="mt-3 text-base font-normal text-[#F5F2FA]">
                Confidentiality
              </h3>
              <p className="mt-1.5 text-xs font-light leading-relaxed text-[#C9A7FF]/80">
                Every personal story and question stays strictly private.
              </p>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>

      {/* Journey Timeline */}
      <div className="mt-20">
        <h3 className="text-center text-2xl font-extralight text-[#F5F2FA] sm:text-3xl">
          The Six-Year Journey
        </h3>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {EXPERIENCE_DATA.timeline.map((item) => (
            <GlassCard key={item.year} tilt className="p-7">
              <span className="text-xs tracking-[0.2em] text-[#E8C47A] uppercase">
                {item.year}
              </span>
              <h4 className="mt-2 text-lg font-normal text-[#F5F2FA]">
                {item.title}
              </h4>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#C9A7FF]/80">
                {item.description}
              </p>
            </GlassCard>
          ))}
        </div>

        <div className="mt-12 flex justify-center gap-4">
          <MagneticButton to="/book" variant="primary">
            Book Your Reading
          </MagneticButton>
          <MagneticButton to="/services" variant="secondary">
            Explore Services
          </MagneticButton>
        </div>
      </div>
    </div>
  )
}
