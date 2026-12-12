import { Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SITE_CONFIG } from '../config/siteConfig'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-[#08060D]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-[#E8C47A]" />
              <span className="text-base font-light tracking-[0.28em] text-[#F5F2FA]">
                {SITE_CONFIG.brand.name}
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm font-light leading-relaxed text-[#C9A7FF]/75">
              {SITE_CONFIG.brand.tagline}.{' '}
              {SITE_CONFIG.brand.experienceYears} years of compassionate,
              confidential Tarot guidance.
            </p>
          </div>

          <div>
            <p className="text-xs font-normal tracking-[0.2em] text-[#E8C47A] uppercase">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm font-light text-[#C9A7FF]/80">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="transition-colors hover:text-[#F5F2FA]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/book"
                  className="text-[#E8C47A] transition-colors hover:text-[#F5F2FA]"
                >
                  Book a Reading
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-normal tracking-[0.2em] text-[#E8C47A] uppercase">
              Connect with Shahana
            </p>
            <div className="mt-4 space-y-2 text-sm font-light text-[#C9A7FF]/80">
              <p>Email: {SITE_CONFIG.contact.email}</p>
              <p>WhatsApp: {SITE_CONFIG.contact.phoneOrWhatsapp}</p>
              <p>Instagram: {SITE_CONFIG.contact.instagram}</p>
              <p className="pt-1 text-xs text-[#C9A7FF]/55">
                {SITE_CONFIG.contact.location}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs font-light text-[#C9A7FF]/55 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {SITE_CONFIG.brand.name} ·{' '}
            {SITE_CONFIG.brand.profession}
          </p>
          <p>Guided by Intuition · Empowered by the Universe</p>
        </div>
      </div>
    </footer>
  )
}
