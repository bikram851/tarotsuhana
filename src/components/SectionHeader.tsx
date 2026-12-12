import { motion } from 'framer-motion'
import { fadeUpVariant } from '../utils/animations'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={`max-w-3xl ${alignment}`}
    >
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8C47A]/25 bg-[#E8C47A]/8 px-3.5 py-1 text-[11px] font-normal tracking-[0.22em] text-[#E8C47A] uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-extralight tracking-tight text-[#F5F2FA] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base font-light leading-relaxed text-[#C9A7FF]/85 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
