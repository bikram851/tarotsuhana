import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Sparkles, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { SITE_CONFIG } from '../config/siteConfig'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* SUHANA Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-[#F5F2FA] focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8C47A]/40 bg-[#190725]/80 text-[#E8C47A] shadow-[0_0_20px_rgba(146,0,255,0.35)] transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-light tracking-[0.28em] text-[#F5F2FA]">
              {SITE_CONFIG.brand.name}
            </span>
            <span className="hidden text-[9px] tracking-[0.2em] text-[#C9A7FF]/70 uppercase sm:block">
              Tarot &amp; Spiritual Insights
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {SITE_CONFIG.navigation.map((item) => {
            const active = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative rounded-full px-3.5 py-2 text-xs font-normal tracking-wide transition-colors duration-200 ${
                  active
                    ? 'text-[#F5F2FA]'
                    : 'text-[#C9A7FF]/75 hover:text-[#F5F2FA]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/8"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Desktop Highlighted CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/book"
            className="hidden rounded-full border border-[#E8C47A]/45 bg-gradient-to-r from-[#6500D9]/90 to-[#9200FF]/90 px-4 py-2 text-xs font-normal tracking-wider text-[#F5F2FA] shadow-[0_0_24px_rgba(146,0,255,0.45)] transition-all duration-300 hover:scale-[1.03] hover:border-[#F000D8]/65 hover:from-[#7A1FFF] hover:to-[#F000D8] hover:shadow-[0_0_32px_rgba(240,0,216,0.6)] sm:inline-flex"
          >
            Book a Reading
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="glass-pill flex h-10 w-10 items-center justify-center rounded-full text-[#F5F2FA] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mt-3 overflow-hidden rounded-3xl border border-white/20 bg-[#1B0D34]/95 p-4 shadow-[0_24px_64px_rgba(8,3,18,0.88),0_0_40px_rgba(240,0,216,0.18)] backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
              {SITE_CONFIG.navigation.map((item) => {
                const active = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-2xl px-4 py-3 text-sm font-normal tracking-wide transition-colors ${
                      active
                        ? 'border border-[#F000D8]/45 bg-[#7A1FFF]/35 text-white'
                        : 'text-[#F3EAFF] hover:bg-[#F000D8]/15 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
              <Link
                to="/book"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#6500D9] to-[#9200FF] px-4 py-3 text-sm font-normal tracking-wide text-white shadow-[0_8px_24px_rgba(146,0,255,0.45)] transition-all hover:to-[#F000D8] hover:shadow-[0_8px_28px_rgba(240,0,216,0.55)]"
              >
                Book a Reading
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
