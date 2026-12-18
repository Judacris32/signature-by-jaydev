import type { ReactNode } from 'react'
import { withAccent } from '@/lib/accent'
import { cn } from '@/lib/cn'
import { Reveal } from './Reveal'

/** Eyebrow + heading (+ optional intro and action on the right). Star a word in the title for the accent. */
export function SectionHeader({ eyebrow, title, text, action, className }: { eyebrow: string; title: string; text?: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', className)}>
      <Reveal className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-4 text-h2 font-semibold text-balance">{withAccent(title)}</h2>
        {text && <p className="mt-5 max-w-xl text-lead text-muted text-pretty">{text}</p>}
      </Reveal>
      {action && <Reveal delay={0.1} className="shrink-0">{action}</Reveal>}
    </div>
  )
}
