import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Compass, ShieldCheck, Sparkles, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import suhanaPortrait from '../assets/suhana-portrait.jpg'
import { GlassCard } from '../components/GlassCard'
import { MagneticButton } from '../components/MagneticButton'
import { SectionHeader } from '../components/SectionHeader'
import {
  InteractiveTarotCard,
  TarotCardArtwork,
} from '../components/TarotCardVisual'
import { ZodiacWheel } from '../components/ZodiacWheel'
import { TAROT_SERVICES } from '../config/servicesData'
import { SITE_CONFIG } from '../config/siteConfig'
import { EASE_LUXURY, fadeUpVariant, staggerContainer } from '../utils/animations'

gsap.registerPlugin(ScrollTrigger)

export function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const wheelRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current || !wheelRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(wheelRef.current, {
        y: 60,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  const featuredServices = TAROT_SERVICES.slice(0, 3)

  return (
    <div className="overflow-hidden">
      {/* FULL-SCREEN CINEMATIC HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
          {/* Left Side: Headline, Introduction & CTAs */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="relative z-10 lg:col-span-6"
          >
            <motion.div variants={fadeUpVariant} className="mb-5 inline-flex">
              <span className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-normal tracking-[0.22em] text-[#E8C47A] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                {SITE_CONFIG.brand.name} · {SITE_CONFIG.brand.experienceYears}{' '}
                Years Experience
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUpVariant}
              className="text-4xl font-extralight tracking-tight text-[#F5F2FA] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]"
            >
              {SITE_CONFIG.brand.heroHeadline}
            </motion.h1>

            <motion.p
              variants={fadeUpVariant}
              className="mt-5 text-lg font-light leading-relaxed text-[#E8C47A]/90 sm:text-xl"
            >
              {SITE_CONFIG.brand.mainHeadline}
            </motion.p>

            <motion.p
              variants={fadeUpVariant}
              className="mt-4 max-w-xl text-base font-light leading-relaxed text-[#C9A7FF]/85"
            >
              {SITE_CONFIG.brand.heroSubheading}{' '}
              {SITE_CONFIG.brand.supportingHeadline}
            </motion.p>

            <motion.div
              variants={fadeUpVariant}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton to="/book" variant="primary">
                Book a Personal Reading
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton to="/services" variant="secondary">
                Explore My Services
              </MagneticButton>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6 text-xs font-light tracking-wider text-[#C9A7FF]/75 uppercase"
            >
              <span className="flex items-center gap-2">
                <Star className="h-3.5 w-3.5 text-[#E8C47A]" />
                6 Years of Tarot Mastery
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-[#E8C47A]" />
                100% Confidential Sessions
              </span>
              <Link
                to="/about"
                className="text-[#E8C47A] underline-offset-4 hover:underline"
              >
                {SITE_CONFIG.brand.ctaSecondary} →
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side: Oversized Tarot Card Composition + Zodiac Wheel */}
          <div className="relative flex min-h-[420px] items-center justify-center sm:min-h-[520px] lg:col-span-6">
            <div
              ref={wheelRef}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <ZodiacWheel className="h-[340px] w-[340px] opacity-80 sm:h-[470px] sm:w-[470px]" />
            </div>

            {/* Ambient violet aura behind cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#9200FF]/25 blur-[90px]"
            />

            {/* Layered 3-Card Tarot Composition */}
            <div className="relative flex h-[360px] w-full max-w-[440px] items-center justify-center sm:h-[420px]">
              {/* Left Tilted Card */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -30, rotate: -14 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0.9, x: 0, rotate: -10, y: [0, -8, 0] }
                }
                transition={{
                  opacity: { duration: 0.8, delay: 0.25, ease: EASE_LUXURY },
                  y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="absolute left-2 top-10 z-10 h-[250px] w-[165px] transition-all duration-300 hover:z-30 focus-within:z-30 sm:left-4 sm:h-[290px] sm:w-[190px]"
              >
                <InteractiveTarotCard
                  arcana="moon"
                  title="The Moon"
                  roman="XVIII"
                  message="Trust the quiet wisdom beneath surface uncertainty. Intuition sees what logic overlooks."
                  className="h-full w-full"
                />
              </motion.div>

              {/* Right Tilted Card */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 30, rotate: 14 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0.9, x: 0, rotate: 10, y: [0, 8, 0] }
                }
                transition={{
                  opacity: { duration: 0.8, delay: 0.35, ease: EASE_LUXURY },
                  y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                }}
                className="absolute right-2 top-10 z-10 h-[250px] w-[165px] transition-all duration-300 hover:z-30 focus-within:z-30 sm:right-4 sm:h-[290px] sm:w-[190px]"
              >
                <InteractiveTarotCard
                  arcana="lovers"
                  title="The Lovers"
                  roman="VI"
                  message="Alignment begins when your choices reflect your deepest values and emotional truth."
                  className="h-full w-full"
                />
              </motion.div>

              {/* Center Hero Card */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.94 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: [0, -10, 0], scale: 1 }
                }
                transition={{
                  opacity: { duration: 0.9, delay: 0.15, ease: EASE_LUXURY },
                  scale: { duration: 0.9, delay: 0.15, ease: EASE_LUXURY },
                  y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="relative z-20 h-[285px] w-[188px] shadow-[0_30px_80px_rgba(101,0,217,0.5)] sm:h-[330px] sm:w-[218px]"
              >
                <InteractiveTarotCard
                  arcana="star"
                  title="The Star"
                  roman="XVII"
                  message="Hope, renewal, and cosmic clarity are unfolding around you. Tap any card to explore."
                  className="h-full w-full"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* MEET SUHANA PREVIEW */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <GlassCard className="p-7 sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm overflow-hidden rounded-[20px] border border-[#E8C47A]/30">
                <img
                  src={suhanaPortrait}
                  alt="Suhana — Professional Tarot Reader"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08060D]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#F5F2FA]">
                  <span className="tracking-[0.2em] uppercase">Suhana</span>
                  <span className="rounded-full border border-[#E8C47A]/40 bg-[#08060D]/70 px-3 py-1 text-[#E8C47A]">
                    6 Years Experience
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="text-xs font-normal tracking-[0.22em] text-[#E8C47A] uppercase">
                Meet Your Guide
              </span>
              <h2 className="mt-3 text-3xl font-extralight text-[#F5F2FA] sm:text-4xl">
                Clarity Rooted in Six Years of Intuition &amp; Care
              </h2>
              <p className="mt-5 text-base font-light leading-relaxed text-[#C9A7FF]/85">
                With 6 years of experience in Tarot Reading, Suhana believes every
                individual deserves clarity, understanding and a space to explore
                life&apos;s questions. Through thoughtful tarot guidance, she helps
                people reflect on their journeys, relationships, career paths and
                personal growth.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <MagneticButton to="/about" variant="secondary">
                  Discover My Journey
                  <Compass className="h-4 w-4 text-[#E8C47A]" />
                </MagneticButton>
                <MagneticButton to="/experience" variant="ghost">
                  Explore 6-Year Experience →
                </MagneticButton>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* FEATURED TAROT SERVICES */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <SectionHeader
          eyebrow="Personal Consultations"
          title="Curated Tarot Readings"
          subtitle="Thoughtful, confidential sessions tailored to your questions in love, career, and spiritual clarity."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featuredServices.map((service) => (
            <GlassCard key={service.id} tilt className="flex flex-col p-6">
              <div className="mb-5 h-44 w-full">
                <TarotCardArtwork
                  arcana={service.cardArcana}
                  title={service.cardTitle}
                  roman={service.cardRoman}
                  compact
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#E8C47A]">
                <span>{service.duration}</span>
                <span className="font-normal">{service.price}</span>
              </div>
              <h3 className="mt-2 text-xl font-light text-[#F5F2FA]">
                {service.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm font-light leading-relaxed text-[#C9A7FF]/80">
                {service.description}
              </p>
              <div className="mt-6 pt-4 border-t border-white/10">
                <Link
                  to={`/book?service=${service.id}`}
                  className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#E8C47A] uppercase transition-colors hover:text-[#F5F2FA]"
                >
                  Book Now <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="mt-10 text-center">
          <MagneticButton to="/services" variant="secondary">
            View All 6 Tarot Services
          </MagneticButton>
        </div>
      </section>
    </div>
  )
}
