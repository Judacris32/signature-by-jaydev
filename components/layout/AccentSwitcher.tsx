'use client'
import { useEffect, useState } from 'react'
import { theme, type Accent } from '@/content/site'
import { cn } from '@/lib/cn'

const SWATCH: Record<Accent, string> = { indigo: '#4F46E5', emerald: '#048D62', coral: '#E24A2F', amber: '#C46A00' }

/** Demo helper: lets visitors try the accent presets. Hide it with theme.showAccentSwitcher = false. */
export function AccentSwitcher() {
  const [current, setCurrent] = useState<Accent>(theme.accent)
  useEffect(() => setCurrent((document.documentElement.getAttribute('data-accent') as Accent) || theme.accent), [])
  if (!theme.showAccentSwitcher) return null
  const pick = (a: Accent) => {
    setCurrent(a)
    document.documentElement.setAttribute('data-accent', a)
    try {
      localStorage.setItem('sig-accent', a)
    } catch {}
  }
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-muted">Accent</span>
      <div className="flex gap-2">
        {(Object.keys(SWATCH) as Accent[]).map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => pick(a)}
            aria-label={`Use the ${a} accent`}
            aria-pressed={current === a}
            className={cn('h-7 w-7 rounded-full ring-offset-2 ring-offset-bg transition-transform duration-300 hover:scale-110', current === a && 'ring-2 ring-fg')}
            style={{ background: SWATCH[a] }}
          />
        ))}
      </div>
    </div>
  )
}
