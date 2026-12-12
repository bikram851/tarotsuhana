import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BookOpen, X } from 'lucide-react'
import { GlassCard } from '../components/GlassCard'
import { SectionHeader } from '../components/SectionHeader'
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogArticle,
  type BlogCategory,
} from '../config/blogData'
import { cardRevealVariant, staggerContainer } from '../utils/animations'

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('All')
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(
    null
  )

  const filteredArticles =
    activeCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === activeCategory)

  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8">
      <SectionHeader
        eyebrow="Blog & Insights"
        title="Reflections on Tarot, Intuition & Clarity"
        subtitle="Editorial essays on archetypal wisdom, mindful relationships, aligned ambition, and inner stillness."
      />

      {/* Category Filter Pills */}
      <div className="mt-10 flex flex-wrap justify-center gap-2.5">
        {BLOG_CATEGORIES.map((category) => {
          const active = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-xs tracking-wide transition-all duration-300 cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-[#6500D9] to-[#9200FF] text-[#F5F2FA] shadow-[0_0_24px_rgba(146,0,255,0.5)]'
                  : 'glass-pill text-[#C9A7FF]/80 hover:text-[#F5F2FA]'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>

      {/* Articles Grid */}
      <motion.div
        key={activeCategory}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
      >
        {filteredArticles.map((article) => (
          <motion.div key={article.id} variants={cardRevealVariant}>
            <GlassCard tilt className="flex h-full flex-col overflow-hidden">
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08060D] via-transparent to-transparent" />
                <span className="glass-pill absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[10px] tracking-[0.16em] text-[#E8C47A] uppercase">
                  {article.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-[11px] font-light text-[#C9A7FF]/65">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="mt-3 text-lg font-normal leading-snug text-[#F5F2FA]">
                  {article.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm font-light leading-relaxed text-[#C9A7FF]/80">
                  {article.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="mt-6 inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#E8C47A] uppercase transition-colors hover:text-[#F5F2FA] cursor-pointer"
                >
                  Read More <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.article
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface max-h-[85vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#E8C47A] uppercase">
                  <BookOpen className="h-3.5 w-3.5" />
                  {selectedArticle.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Close article"
                  className="glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[#F5F2FA] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h2 className="mt-4 text-2xl font-extralight text-[#F5F2FA] sm:text-3xl">
                {selectedArticle.title}
              </h2>
              <p className="mt-2 text-xs text-[#C9A7FF]/65">
                By Shahana · {selectedArticle.date} · {selectedArticle.readTime}
              </p>

              <div className="mt-6 space-y-4 text-base font-light leading-relaxed text-[#F5F2FA]/90">
                {selectedArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
