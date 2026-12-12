export interface TestimonialItem {
  id: string
  clientInitials: string
  clientLabel: string
  readingType: string
  quote: string
  isSamplePlaceholder: boolean
}

/**
 * Editable testimonials data structure.
 * Note: Per brand integrity guidelines, these entries are clearly marked
 * as sample placeholders until Shahana provides verified client feedback.
 */
export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'sample-1',
    clientInitials: 'S.M.',
    clientLabel: 'Sample Client Placeholder · London',
    readingType: 'Personal Growth & Life Guidance',
    quote:
      'Placeholder testimonial: Shahana creates an extraordinarily calm, thoughtful space. Her reading helped me step back from overwhelm and see my next chapter with quiet confidence.',
    isSamplePlaceholder: true,
  },
  {
    id: 'sample-2',
    clientInitials: 'A.K.',
    clientLabel: 'Sample Client Placeholder · New York',
    readingType: 'Career & Professional Growth',
    quote:
      'Placeholder testimonial: Grounded, articulate, and deeply intuitive. Nothing felt generic—every card interpretation connected directly to the decision I was facing.',
    isSamplePlaceholder: true,
  },
  {
    id: 'sample-3',
    clientInitials: 'R.V.',
    clientLabel: 'Sample Client Placeholder · Dubai',
    readingType: 'Love & Relationship Reading',
    quote:
      'Placeholder testimonial: Shahana’s empathy and clarity made a difficult emotional crossroads feel understandable. I left the session feeling lighter and centered.',
    isSamplePlaceholder: true,
  },
  {
    id: 'sample-4',
    clientInitials: 'M.D.',
    clientLabel: 'Sample Client Placeholder · Singapore',
    readingType: 'Spiritual Clarity Reading',
    quote:
      'Placeholder testimonial: A truly refined and respectful consultation experience. Her six years of practice show in the depth and care of every insight.',
    isSamplePlaceholder: true,
  },
  {
    id: 'sample-5',
    clientInitials: 'E.L.',
    clientLabel: 'Sample Client Placeholder · Toronto',
    readingType: 'General Tarot Consultation',
    quote:
      'Placeholder testimonial: Thoughtful, confidential, and empowering. Shahana guides you toward your own inner wisdom rather than telling you what to fear.',
    isSamplePlaceholder: true,
  },
]
