'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { categories, projects, type Category } from '@/content/site'
import { cn } from '@/lib/cn'
import { EASE } from '@/lib/motion'
import { ProjectCard } from './ProjectCard'

export function WorkGrid() {
  const [filter, setFilter] = useState<'All' | Category>('All')
  const used = categories.filter((c) => projects.some((p) => p.category === c))
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  return (
    <section className="wrap pb-20 md:pb-28">
      <div role="tablist" aria-label="Filter projects" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {(['All', ...used] as const).map((c) => {
          const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length
          return (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={cn(
                'shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300',
                filter === c ? 'border-fg bg-fg text-bg' : 'border-line/15 text-fg hover:border-accent hover:bg-accent hover:text-accent-fg',
              )}
            >
              {c} <span className="ml-1 opacity-60">{count}</span>
            </button>
          )
        })}
      </div>
      <motion.div layout className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
            >
              <ProjectCard project={p} priority={i < 2} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
