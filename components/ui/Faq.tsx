'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="border-t border-line/10">
      {items.map((f, i) => {
        const on = open === i
        return (
          <div key={f.q} className="border-b border-line/10">
            <button type="button" onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="group flex w-full items-center justify-between gap-6 py-6 text-left">
              <span className="text-[1.12rem] font-semibold tracking-[-0.015em] transition-colors duration-300 group-hover:text-accent">{f.q}</span>
              <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line/15 transition duration-300', on ? 'rotate-45 border-accent bg-accent text-accent-fg' : 'group-hover:border-fg group-hover:bg-fg group-hover:text-bg')}>
                <Plus className="h-4 w-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
                  <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
