import tarotAltarImg from '../assets/tarot-altar.jpg'
import shahanaPortraitImg from '../assets/shahana-portrait.jpg'

export type BlogCategory =
  | 'All'
  | 'Tarot Knowledge'
  | 'Love & Relationships'
  | 'Career & Life'
  | 'Self Discovery'
  | 'Spiritual Insights'

export interface BlogArticle {
  id: string
  category: Exclude<BlogCategory, 'All'>
  title: string
  excerpt: string
  readTime: string
  date: string
  coverImage: string
  content: string[]
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Tarot Knowledge',
  'Love & Relationships',
  'Career & Life',
  'Self Discovery',
  'Spiritual Insights',
]

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'tarot-as-a-mirror',
    category: 'Tarot Knowledge',
    title: 'Tarot as a Mirror: Why the Cards Reflect Possibility, Not Fate',
    excerpt:
      'Understanding how archetypal imagery illuminates your present energy and empowers conscious, grounded choices.',
    readTime: '4 min read',
    date: 'December 2026',
    coverImage: tarotAltarImg,
    content: [
      'When people approach Tarot for the first time, they often wonder whether the cards reveal a fixed, unchangeable future. In practice, Tarot is far more empowering: it acts as a quiet mirror to your present momentum.',
      'Each Major and Minor Arcana card captures a universal human experience—uncertainty, courage, transition, stillness, or renewal. When a card appears in a spread, it invites you to notice what is already unfolding beneath the surface.',
      'Across six years of reading for clients around the world, the most transformative sessions happen when you bring curiosity rather than fear. The cards illuminate options; your awareness shapes what comes next.',
    ],
  },
  {
    id: 'clarity-in-love',
    category: 'Love & Relationships',
    title: 'Navigating Emotional Crossroads with Compassionate Intuition',
    excerpt:
      'How a relationship reading helps untangle unspoken feelings, attachment patterns, and timing with grace.',
    readTime: '5 min read',
    date: 'November 2026',
    coverImage: shahanaPortraitImg,
    content: [
      'Questions of the heart rarely have simple binary answers. Often, what we seek in a Love & Relationship reading is not a prediction, but clarity on our own emotional truth.',
      'By looking at mutual intentions, unspoken blocks, and the energetic foundation between two people, Tarot gently highlights where communication, patience, or healthy boundaries are needed.',
      'True spiritual guidance honors both your vulnerability and your self-worth.',
    ],
  },
  {
    id: 'career-alignment',
    category: 'Career & Life',
    title: 'Aligned Ambition: Using Tarot Before a Major Career Pivot',
    excerpt:
      'Practical ways intuitive reflection complements strategic planning when evaluating new roles or creative leaps.',
    readTime: '4 min read',
    date: 'November 2026',
    coverImage: tarotAltarImg,
    content: [
      'Logic and spreadsheets can map out compensation and risk, yet major career decisions still hinge on alignment, timing, and energy.',
      'In a Career & Professional Growth session, cards like The Chariot or the Ace of Pentacles often point to where your momentum is naturally supported—and where burnout may be signaling a need for redirection.',
      'Intuition does not replace strategy; it sharpens it by helping you listen to what genuinely resonates.',
    ],
  },
  {
    id: 'quiet-self-discovery',
    category: 'Self Discovery',
    title: 'The Art of Stillness: Lessons from The Hermit Archetype',
    excerpt:
      'Why stepping back from external noise is often the fastest path to inner clarity and renewed purpose.',
    readTime: '3 min read',
    date: 'October 2026',
    coverImage: shahanaPortraitImg,
    content: [
      'In a fast-moving world, stillness can feel unfamiliar. Yet The Hermit—one of Tarot’s most luminous cards—reminds us that wisdom rarely arrives in a rush.',
      'Taking space to ask honest questions about what you have outgrown creates room for authentic alignment. Clarity is not forced; it is uncovered.',
    ],
  },
  {
    id: 'trusting-synchronicity',
    category: 'Spiritual Insights',
    title: 'Recognizing Synchronicities Without Losing Your Grounding',
    excerpt:
      'A balanced approach to spiritual signs, intuition, and staying anchored in everyday reality.',
    readTime: '4 min read',
    date: 'October 2026',
    coverImage: tarotAltarImg,
    content: [
      'Meaningful coincidences and intuitive nudges can feel deeply reassuring during seasons of change. The key is pairing spiritual openness with emotional grounding.',
      'When you approach spiritual insights with calm discernment, every sign becomes an invitation to breathe deeper, trust your steadiness, and move forward intentionally.',
    ],
  },
]
