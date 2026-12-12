import { useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, CheckCircle2, Lock, Sparkles } from 'lucide-react'
import { GlassCard } from '../components/GlassCard'
import { MagneticButton } from '../components/MagneticButton'
import { SectionHeader } from '../components/SectionHeader'
import { EXPERIENCE_DATA } from '../config/experienceData'
import { fadeUpVariant, staggerContainer } from '../utils/animations'

function AnimatedYearsCounter({ target }: { target: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let current = 0
    const stepTime = 140
    const timer = setInterval(() => {
      current += 1
      setCount(current)
      if (current >= target) clearInterval(timer)
    }, stepTime)
    return () => clearInterval(timer)
  }, [isInView, target])

  return (
    <div ref={ref} className="text-center">
      <div className="text-6xl font-extralight tracking-tight text-[#E8C47A] sm:text-7xl">
        {count}
        <span className="text-3xl text-[#C9A7FF]">+</span>
      </div>
      <p className="mt-2 text-xs tracking-[0.25em] text-[#C9A7FF]/80 uppercase">
        Years of Tarot Reading
      </p>
    </div>
  )
}

export function ExperiencePage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8">
      <SectionHeader
        eyebrow="My Tarot Experience"
        title="Six Years of Intuition, Insight & Guidance"
        subtitle="A practice built on deep archetypal knowledge, client-centered empathy, and strict confidentiality."
      />

      {/* Counter & Core Ethos */}
      <div className="mt-14 grid gap-6 lg:grid-cols-12">
        <GlassCard className="flex flex-col items-center justify-center p-10 lg:col-span-4">
          <AnimatedYearsCounter target={EXPERIENCE_DATA.years} />
          <p className="mt-5 text-center text-sm font-light leading-relaxed text-[#C9A7FF]/80">
            Dedicated to helping individuals navigate life&apos;s pivotal moments
            with clarity, grace, and self-awareness.
          </p>
        </GlassCard>

        <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
          {EXPERIENCE_DATA.pillars.map((pillar, index) => {
            const Icon = index === 0 ? Sparkles : index === 1 ? Lock : Award
            return (
              <GlassCard key={pillar.title} tilt className="p-6">
                <Icon className="h-5 w-5 text-[#E8C47A]" />
                <h3 className="mt-4 text-lg font-normal text-[#F5F2FA]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm font-light leading-relaxed text-[#C9A7FF]/80">
                  {pillar.description}
                </p>
              </GlassCard>
            )
          })}
        </div>
      </div>

      {/* Animated Timeline */}
      <div className="mt-16">
        <h3 className="text-center text-2xl font-extralight text-[#F5F2FA] sm:text-3xl">
          Evolution of Practice
        </h3>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative mt-10 space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-px before:bg-gradient-to-b before:from-[#E8C47A]/60 before:via-[#9200FF]/50 before:to-transparent md:before:left-1/2"
        >
          {EXPERIENCE_DATA.timeline.map((item, idx) => (
            <motion.div
              key={item.year}
              variants={fadeUpVariant}
              className={`relative flex flex-col md:flex-row ${
                idx % 2 === 0 ? 'md:justify-start' : 'md:justify-end'
              }`}
            >
              <div className="pl-12 md:w-[46%] md:pl-0">
                <GlassCard className="p-6">
                  <span className="text-xs tracking-[0.2em] text-[#E8C47A] uppercase">
                    {item.year}
                  </span>
                  <h4 className="mt-2 text-lg font-normal text-[#F5F2FA]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm font-light leading-relaxed text-[#C9A7FF]/80">
                    {item.description}
                  </p>
                </GlassCard>
              </div>
              <span
                aria-hidden="true"
                className="absolute top-7 left-3.5 h-3 w-3 rounded-full border border-[#E8C47A] bg-[#08060D] shadow-[0_0_12px_rgba(232,196,122,0.8)] md:left-1/2 md:-translate-x-1.5"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Areas of Reading Expertise */}
      <div className="mt-16">
        <GlassCard className="p-8 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs tracking-[0.2em] text-[#E8C47A] uppercase">
                Areas of Expertise
              </span>
              <h3 className="mt-2 text-2xl font-extralight text-[#F5F2FA] sm:text-3xl">
                Client-Focused &amp; Respectful Guidance
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#C9A7FF]/80">
                Every spread is adapted to your question, never rushed, and held
                with complete discretion.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {EXPERIENCE_DATA.expertiseAreas.map((area) => (
                <div
                  key={area}
                  className="glass-pill flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-light text-[#F5F2FA]/90"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E8C47A]" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="mt-12 text-center">
        <MagneticButton to="/book" variant="primary">
          Schedule Your Session
        </MagneticButton>
      </div>
    </div>
  )
}
