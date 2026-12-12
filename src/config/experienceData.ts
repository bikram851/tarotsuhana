export interface ExperienceMilestone {
  year: string
  title: string
  description: string
}

export const EXPERIENCE_DATA = {
  years: 6,
  pillars: [
    {
      title: 'Intuitive Precision',
      description:
        'Six years of dedicated card study and intuitive practice allow nuanced patterns and subtle messages to surface clearly.',
    },
    {
      title: 'Confidential & Non-Judgmental',
      description:
        'Every consultation is held in strict confidence—an emotionally safe, respectful sanctuary for honest reflection.',
    },
    {
      title: 'Empowerment Over Fear',
      description:
        'Tarot is a mirror for clarity and agency, never fatalism. Sessions focus on actionable awareness and inner alignment.',
    },
  ],
  expertiseAreas: [
    'Major & Minor Arcana Synthesis',
    'Relationship & Emotional Dynamics',
    'Career & Purpose Transitions',
    'Mindful Decision-Making Spreads',
    'Spiritual Alignment & Shadow Reflection',
    'Energetic Timing & Seasonal Outlooks',
  ],
  timeline: [
    {
      year: 'Year 1 – 2',
      title: 'Foundations in Archetypal Symbolism',
      description:
        'Deep study of traditional Tarot symbolism, intuitive journaling, and private one-on-one practice readings.',
    },
    {
      year: 'Year 3 – 4',
      title: 'Dedicated Client Consultations',
      description:
        'Refining bespoke spreads for relationships, career crossroads, and personal growth with clients across time zones.',
    },
    {
      year: 'Year 5 – 6',
      title: 'SHAHANA — International Spiritual Guidance',
      description:
        'Bringing six years of seasoned intuition into a refined, modern consultation experience rooted in clarity and trust.',
    },
  ] as ExperienceMilestone[],
}
