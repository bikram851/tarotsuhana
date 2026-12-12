import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Sparkles,
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { GlassCard } from '../components/GlassCard'
import { MagneticButton } from '../components/MagneticButton'
import { SectionHeader } from '../components/SectionHeader'
import { TAROT_SERVICES } from '../config/servicesData'
import {
  submitBookingRequest,
  type BookingPayload,
} from '../services/firebaseReady'

const TODAY_ISO = new Date().toISOString().split('T')[0]

const AVAILABLE_TIMES = [
  '10:00 AM',
  '11:30 AM',
  '02:00 PM',
  '04:00 PM',
  '06:30 PM',
  '08:00 PM',
]

export function BookReadingPage() {
  const [searchParams] = useSearchParams()
  const initialService =
    searchParams.get('service') || TAROT_SERVICES[0].id

  const [serviceId, setServiceId] = useState(initialService)
  const [date, setDate] = useState('')
  const [time, setTime] = useState(AVAILABLE_TIMES[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [questions, setQuestions] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [confirmation, setConfirmation] = useState<BookingPayload | null>(null)

  const selectedService =
    TAROT_SERVICES.find((s) => s.id === serviceId) || TAROT_SERVICES[0]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!date || !name.trim() || !email.trim() || !phone.trim()) return

    setSubmitting(true)
    try {
      const result = await submitBookingRequest({
        serviceId: selectedService.id,
        serviceTitle: selectedService.title,
        price: selectedService.price,
        duration: selectedService.duration,
        date,
        time,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        questions: questions.trim(),
      })
      setConfirmation(result)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-5 pt-32 pb-20 sm:px-8">
      <SectionHeader
        eyebrow="Private Consultation"
        title="Book Your Personal Tarot Reading"
        subtitle="Select your reading, preferred date and time, and share the questions on your heart."
      />

      {confirmation ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12"
        >
          <GlassCard className="p-8 text-center sm:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#E8C47A]/40 bg-[#190725] text-[#E8C47A]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="mt-5 text-xs tracking-[0.22em] text-[#E8C47A] uppercase">
              Booking Request Confirmed · Ref {confirmation.id}
            </p>
            <h3 className="mt-2 text-3xl font-extralight text-[#F5F2FA]">
              Thank You, {confirmation.name}
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm font-light leading-relaxed text-[#C9A7FF]/85">
              Your consultation request with Shahana has been recorded. A
              confirmation and session link will be shared with{' '}
              <span className="text-[#F5F2FA]">{confirmation.email}</span>.
            </p>

            <div className="mx-auto mt-8 grid max-w-xl gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-left text-sm sm:grid-cols-2">
              <div>
                <span className="text-xs text-[#C9A7FF]/65">Service</span>
                <p className="font-normal text-[#F5F2FA]">
                  {confirmation.serviceTitle}
                </p>
              </div>
              <div>
                <span className="text-xs text-[#C9A7FF]/65">
                  Duration &amp; Fee
                </span>
                <p className="font-normal text-[#E8C47A]">
                  {confirmation.duration} · {confirmation.price}
                </p>
              </div>
              <div>
                <span className="text-xs text-[#C9A7FF]/65">Date</span>
                <p className="font-normal text-[#F5F2FA]">{confirmation.date}</p>
              </div>
              <div>
                <span className="text-xs text-[#C9A7FF]/65">Time</span>
                <p className="font-normal text-[#F5F2FA]">{confirmation.time}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <MagneticButton
                onClick={() => setConfirmation(null)}
                variant="secondary"
              >
                Book Another Session
              </MagneticButton>
              <MagneticButton to="/" variant="ghost">
                Return Home
              </MagneticButton>
            </div>
          </GlassCard>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {/* Step 1: Service */}
            <GlassCard className="p-6 sm:p-8">
              <label className="text-xs tracking-[0.2em] text-[#E8C47A] uppercase">
                1. Choose Tarot Reading Service
              </label>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {TAROT_SERVICES.map((service) => {
                  const selected = service.id === serviceId
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setServiceId(service.id)}
                      className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[#E8C47A]/60 bg-[#6500D9]/25 shadow-[0_0_24px_rgba(146,0,255,0.28)]'
                          : 'border-white/10 bg-white/5 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs text-[#E8C47A]">
                        <span>{service.duration}</span>
                        <span>{service.price}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-normal text-[#F5F2FA]">
                        {service.title}
                      </p>
                    </button>
                  )
                })}
              </div>
            </GlassCard>

            {/* Step 2 & 3: Date & Time */}
            <GlassCard className="p-6 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#E8C47A] uppercase"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    2. Select Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={TODAY_ISO}
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-3 w-full rounded-2xl border border-white/15 bg-[#08060D]/70 px-4 py-3 text-sm text-[#F5F2FA] focus:border-[#9200FF] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#E8C47A] uppercase">
                    <Clock className="h-3.5 w-3.5" />
                    3. Select Available Time
                  </span>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {AVAILABLE_TIMES.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`rounded-xl border px-3 py-2 text-xs transition-all cursor-pointer ${
                          time === slot
                            ? 'border-[#E8C47A]/60 bg-[#6500D9]/30 text-[#F5F2FA]'
                            : 'border-white/10 bg-white/5 text-[#C9A7FF]/80 hover:border-white/25'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Steps 4-7: Client Details & Questions */}
            <GlassCard className="p-6 sm:p-8">
              <span className="text-xs tracking-[0.2em] text-[#E8C47A] uppercase">
                4. Your Details &amp; Consultation Questions
              </span>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="client-name"
                    className="block text-xs text-[#C9A7FF]/80"
                  >
                    Full Name *
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[#08060D]/70 px-4 py-3 text-sm text-[#F5F2FA] placeholder:text-white/30 focus:border-[#9200FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="client-email"
                    className="block text-xs text-[#C9A7FF]/80"
                  >
                    Email Address *
                  </label>
                  <input
                    id="client-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[#08060D]/70 px-4 py-3 text-sm text-[#F5F2FA] placeholder:text-white/30 focus:border-[#9200FF] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="client-phone"
                    className="block text-xs text-[#C9A7FF]/80"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="client-phone"
                    type="tel"
                    required
                    placeholder="+1 234 567 8900"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[#08060D]/70 px-4 py-3 text-sm text-[#F5F2FA] placeholder:text-white/30 focus:border-[#9200FF] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="client-questions"
                    className="block text-xs text-[#C9A7FF]/80"
                  >
                    Consultation Questions or Focus Areas
                  </label>
                  <textarea
                    id="client-questions"
                    rows={4}
                    placeholder="Share any context or questions you would like Shahana to hold space for during your reading..."
                    value={questions}
                    onChange={(e) => setQuestions(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[#08060D]/70 px-4 py-3 text-sm text-[#F5F2FA] placeholder:text-white/30 focus:border-[#9200FF] focus:outline-none"
                  />
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Summary & Confirm */}
          <div className="lg:col-span-4">
            <GlassCard className="sticky top-28 p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#E8C47A] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Session Summary
              </div>

              <h3 className="mt-4 text-xl font-light text-[#F5F2FA]">
                {selectedService.title}
              </h3>
              <p className="mt-1 text-xs text-[#C9A7FF]/75">
                With Shahana · {selectedService.duration}
              </p>

              <div className="mt-6 space-y-2.5 border-y border-white/10 py-4 text-sm font-light">
                <div className="flex justify-between">
                  <span className="text-[#C9A7FF]/75">Date</span>
                  <span className="text-[#F5F2FA]">
                    {date || 'Select a date'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#C9A7FF]/75">Time</span>
                  <span className="text-[#F5F2FA]">{time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#C9A7FF]/75">Consultation Fee</span>
                  <span className="font-normal text-[#E8C47A]">
                    {selectedService.price}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] font-light text-[#C9A7FF]/75">
                <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C47A]" />
                <span>
                  Payment gateway integration ready—no online charge is taken
                  until your appointment is confirmed.
                </span>
              </div>

              <div className="mt-6">
                <MagneticButton
                  type="submit"
                  variant="primary"
                  disabled={submitting}
                  className="w-full"
                >
                  {submitting ? 'Confirming...' : 'Confirm Booking'}
                </MagneticButton>
              </div>
            </GlassCard>
          </div>
        </form>
      )}
    </div>
  )
}
