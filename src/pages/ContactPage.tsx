import { useState } from 'react'
import { AtSign, CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react'
import { GlassCard } from '../components/GlassCard'
import { MagneticButton } from '../components/MagneticButton'
import { SectionHeader } from '../components/SectionHeader'
import { SITE_CONFIG } from '../config/siteConfig'
import { submitContactInquiry } from '../services/firebaseReady'

export function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSending(true)
    try {
      await submitContactInquiry({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || 'Tarot Inquiry',
        message: message.trim(),
      })
      setSent(true)
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pt-32 pb-20 sm:px-8">
      <SectionHeader
        eyebrow="Connect"
        title="Your Journey Towards Clarity Begins Here."
        subtitle="Reach out for private reading inquiries, collaboration requests, or guidance on choosing the right Tarot session."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-12">
        {/* Glass Contact Card */}
        <div className="lg:col-span-5">
          <GlassCard className="h-full p-8">
            <span className="text-xs tracking-[0.22em] text-[#E8C47A] uppercase">
              Direct Contact
            </span>
            <h3 className="mt-3 text-2xl font-extralight text-[#F5F2FA]">
              {SITE_CONFIG.contact.name}
            </h3>
            <p className="mt-1 text-sm font-light text-[#C9A7FF]/80">
              {SITE_CONFIG.brand.profession} ·{' '}
              {SITE_CONFIG.brand.experienceYears} Years Experience
            </p>

            <div className="mt-8 space-y-5">
              <div className="glass-pill flex items-start gap-3.5 rounded-2xl p-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C47A]" />
                <div>
                  <p className="text-xs text-[#C9A7FF]/65 uppercase">Email</p>
                  <p className="mt-0.5 text-sm font-light text-[#F5F2FA]">
                    {SITE_CONFIG.contact.email}
                  </p>
                </div>
              </div>

              <div className="glass-pill flex items-start gap-3.5 rounded-2xl p-4">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C47A]" />
                <div>
                  <p className="text-xs text-[#C9A7FF]/65 uppercase">
                    WhatsApp / Phone
                  </p>
                  <p className="mt-0.5 text-sm font-light text-[#F5F2FA]">
                    {SITE_CONFIG.contact.phoneOrWhatsapp}
                  </p>
                </div>
              </div>

              <div className="glass-pill flex items-start gap-3.5 rounded-2xl p-4">
                <AtSign className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C47A]" />
                <div>
                  <p className="text-xs text-[#C9A7FF]/65 uppercase">
                    Instagram
                  </p>
                  <p className="mt-0.5 text-sm font-light text-[#F5F2FA]">
                    {SITE_CONFIG.contact.instagram}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-8 text-xs font-light text-[#C9A7FF]/65">
              {SITE_CONFIG.contact.availability} ·{' '}
              {SITE_CONFIG.contact.location}
            </p>
          </GlassCard>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <GlassCard className="p-8">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-10 w-10 text-[#E8C47A]" />
                <h3 className="mt-4 text-2xl font-extralight text-[#F5F2FA]">
                  Message Received
                </h3>
                <p className="mt-2 max-w-md text-sm font-light text-[#C9A7FF]/80">
                  Thank you for reaching out. Shahana will respond to your
                  message with care.
                </p>
                <div className="mt-6">
                  <MagneticButton
                    onClick={() => setSent(false)}
                    variant="secondary"
                  >
                    Send Another Message
                  </MagneticButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-light text-[#F5F2FA]">
                  Send a Personal Note
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs text-[#C9A7FF]/80"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[#08060D]/70 px-4 py-3 text-sm text-[#F5F2FA] placeholder:text-white/30 focus:border-[#9200FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs text-[#C9A7FF]/80"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[#08060D]/70 px-4 py-3 text-sm text-[#F5F2FA] placeholder:text-white/30 focus:border-[#9200FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs text-[#C9A7FF]/80"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Question about a Tarot session"
                    className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[#08060D]/70 px-4 py-3 text-sm text-[#F5F2FA] placeholder:text-white/30 focus:border-[#9200FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs text-[#C9A7FF]/80"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can Shahana support your journey?"
                    className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[#08060D]/70 px-4 py-3 text-sm text-[#F5F2FA] placeholder:text-white/30 focus:border-[#9200FF] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <MagneticButton
                    type="submit"
                    variant="primary"
                    disabled={sending}
                  >
                    {sending ? 'Sending...' : 'Send Message'}
                    <Send className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
