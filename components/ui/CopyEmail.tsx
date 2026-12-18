'use client'
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { profile } from '@/content/site'
import { cn } from '@/lib/cn'

export function CopyEmail({ className, tone = 'default' }: { className?: string; tone?: 'default' | 'inverse' | 'glass' }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }
  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-5 py-3 text-[0.92rem] font-semibold transition-colors duration-300',
        tone === 'inverse' ? 'border-bg/20 text-bg hover:border-bg hover:bg-bg hover:text-fg' : tone === 'glass' ? 'border-white/25 bg-white/10 text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-[#0C0C10]' : 'border-line/15 hover:border-fg hover:bg-fg hover:text-bg',
        className,
      )}
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {copied ? 'Copied!' : 'Copy email'}
    </button>
  )
}
