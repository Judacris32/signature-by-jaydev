import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'accent' | 'outline' | 'glass'

const styles: Record<Variant, string> = {
  primary: 'bg-fg text-bg hover:bg-accent hover:text-accent-fg',
  accent: 'bg-accent text-accent-fg hover:bg-fg hover:text-bg',
  outline: 'border border-line/15 bg-card/60 text-fg backdrop-blur hover:border-fg hover:bg-fg hover:text-bg',
  glass: 'border border-white/25 bg-white/10 text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-[#0C0C10]',
}
const badge: Record<Variant, string> = {
  primary: 'bg-bg/15 group-hover:bg-accent-fg/20',
  accent: 'bg-accent-fg/20 group-hover:bg-bg/15',
  outline: 'bg-fg/[0.07] group-hover:bg-bg/15',
  glass: 'bg-white/15 group-hover:bg-black/10',
}

/** Pill button with an arrow badge. Internal links use next/link; external ones open in a new tab. */
export function Button({
  href,
  children,
  variant = 'primary',
  icon,
  className,
  external,
}: {
  href: string
  children: ReactNode
  variant?: Variant
  icon?: ReactNode
  className?: string
  external?: boolean
}) {
  const cls = cn(
    'group inline-flex items-center justify-center gap-3 rounded-full py-2 pl-6 pr-2 text-[0.95rem] font-semibold transition-colors duration-300',
    styles[variant],
    className,
  )
  const inner = (
    <>
      <span>{children}</span>
      <span className={cn('grid h-9 w-9 place-items-center rounded-full transition-[background-color,transform] duration-300 group-hover:rotate-45', badge[variant])}>
        {icon ?? <ArrowUpRight className="h-[18px] w-[18px]" />}
      </span>
    </>
  )
  const isExternal = external ?? /^(https?:|mailto:)/.test(href)
  return isExternal ? (
    <a href={href} className={cls} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  )
}
