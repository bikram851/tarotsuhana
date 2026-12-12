export interface TarotService {
  id: string
  title: string
  subtitle: string
  description: string
  duration: string
  price: string
  cardArcana: 'lovers' | 'chariot' | 'hermit' | 'wheel' | 'star' | 'moon'
  cardTitle: string
  cardRoman: string
  highlights: string[]
  featured?: boolean
}

export const TAROT_SERVICES: TarotService[] = [
  {
    id: 'love-relationship',
    title: 'Love & Relationship Reading',
    subtitle: 'Heart, Connection & Emotional Truth',
    description:
      'Uncover the deeper emotional currents shaping your romantic life, soul connections, or partnership dynamics with compassionate clarity.',
    duration: '45 Minutes',
    price: '₹95',
    cardArcana: 'lovers',
    cardTitle: 'The Lovers',
    cardRoman: 'VI',
    featured: true,
    highlights: [
      'Emotional alignment & mutual intentions',
      'Navigating crossroads or healing patterns',
      'Actionable guidance for deeper harmony',
    ],
  },
  {
    id: 'career-professional',
    title: 'Career & Professional Growth',
    subtitle: 'Purpose, Ambition & Alignment',
    description:
      'Gain strategic intuitive insight into career transitions, leadership opportunities, creative ventures, and financial alignment.',
    duration: '45 Minutes',
    price: '₹95',
    cardArcana: 'chariot',
    cardTitle: 'The Chariot',
    cardRoman: 'VII',
    highlights: [
      'Evaluating upcoming opportunities & timing',
      'Overcoming professional blocks with clarity',
      'Aligning work with personal purpose',
    ],
  },
  {
    id: 'personal-growth',
    title: 'Personal Growth & Life Guidance',
    subtitle: 'Self-Discovery & Inner Compass',
    description:
      'A reflective deep-dive spread designed to illuminate your current life chapter, inner strengths, and evolving personal path.',
    duration: '60 Minutes',
    price: '₹120',
    cardArcana: 'hermit',
    cardTitle: 'The Hermit',
    cardRoman: 'IX',
    featured: true,
    highlights: [
      'Mindful self-reflection & shadow clarity',
      'Recognizing hidden strengths & lessons',
      'Grounded next steps for personal evolution',
    ],
  },
  {
    id: 'yes-no-reading',
    title: 'Yes / No Tarot Reading',
    subtitle: 'Focused Clarity for Pressing Decisions',
    description:
      'A concise, high-clarity session centered on one or two specific questions where you need grounded perspective and timing insight.',
    duration: '20 Minutes',
    price: '₹55',
    cardArcana: 'wheel',
    cardTitle: 'Wheel of Fortune',
    cardRoman: 'X',
    highlights: [
      'Direct energetic tendency & context',
      'Key influences behind the outcome',
      'Clear, practical takeaway',
    ],
  },
  {
    id: 'general-consultation',
    title: 'General Tarot Consultation',
    subtitle: 'Comprehensive 360° Life Overview',
    description:
      'An expansive reading covering love, career, well-being, and upcoming energetic themes across the months ahead.',
    duration: '60 Minutes',
    price: '₹125',
    cardArcana: 'star',
    cardTitle: 'The Star',
    cardRoman: 'XVII',
    highlights: [
      'Multi-area intuitive spread',
      '3-to-6 month energetic outlook',
      'Open Q&A time for follow-up cards',
    ],
  },
  {
    id: 'spiritual-clarity',
    title: 'Spiritual Clarity Reading',
    subtitle: 'Intuition, Alignment & Soul Messages',
    description:
      'Connect with your higher intuition, release energetic stagnation, and receive gentle spiritual perspective during transformative phases.',
    duration: '50 Minutes',
    price: '₹110',
    cardArcana: 'moon',
    cardTitle: 'The Moon',
    cardRoman: 'XVIII',
    highlights: [
      'Intuitive & spiritual alignment check-in',
      'Understanding recurring signs & synchronicities',
      'Calming, restorative guidance',
    ],
  },
]
