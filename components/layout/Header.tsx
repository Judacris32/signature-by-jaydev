'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { hero, nav, profile, socials } from '@/content/site'
import { cn } from '@/lib/cn'
import { EASE } from '@/lib/motion'
import { ThemeToggle } from './ThemeToggle'
import { SocialGlyph } from '@/components/ui/Icons'

export function Header() {
  const path = usePathname()
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 20)
    setHidden(y > prev && y > 260 && !open)
  })
  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href))
  // Every page opens on a dark photo or band (except the split home hero), so the bar starts light-on-dark.
  const onDark = !scrolled && !open && !(path === '/' && hero.layout === 'split')
  const progress = useScroll().scrollYProgress

  return (
    <>
      <motion.div aria-hidden style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent" />
      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50 pt-4"
      >
        <div className="wrap">
          <div
            className={cn(
              'flex h-16 items-center justify-between rounded-full border pl-6 pr-2 transition-[background-color,border-color,box-shadow] duration-500',
              scrolled || open ? 'border-line/10 bg-card/80 shadow-card backdrop-blur-xl' : onDark ? 'border-white/15 bg-white/[0.06] text-white backdrop-blur-md' : 'border-transparent bg-transparent',
            )}
          >
            <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-[-0.02em]" aria-label={`${profile.name}, home`}>
              <span className={cn('grid h-8 w-8 place-items-center rounded-full text-[0.8rem] font-bold', onDark ? 'bg-white text-[#0C0C10]' : 'bg-fg text-bg')}>
                {profile.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
              </span>
              <span className="text-[1.05rem]">{profile.logo}</span>
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors duration-300',
                    onDark
                      ? active(n.href) ? 'text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'
                      : active(n.href) ? 'text-fg' : 'text-muted hover:bg-fg/[0.06] hover:text-fg',
                  )}
                >
                  {active(n.href) && <motion.span layoutId="nav-pill" className={cn('absolute inset-0 -z-10 rounded-full', onDark ? 'bg-white/15' : 'bg-fg/[0.07]')} transition={{ duration: 0.5, ease: EASE }} />}
                  {n.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle className={onDark ? 'border-white/20 text-white hover:border-white hover:bg-white hover:text-[#0C0C10]' : undefined} />
              <Link
                href="/contact"
                className={cn('group hidden items-center gap-2 rounded-full py-2 pl-5 pr-2 text-[0.92rem] font-semibold transition-colors duration-300 hover:bg-accent hover:text-accent-fg sm:inline-flex', onDark ? 'bg-white text-[#0C0C10]' : 'bg-fg text-bg')}
              >
                Let’s talk
                <span className={cn('grid h-8 w-8 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45', onDark ? 'bg-black/10' : 'bg-bg/15')}>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-label={open ? 'Close menu' : 'Open menu'}
                className={cn('grid h-10 w-10 place-items-center rounded-full transition-colors duration-300 hover:bg-accent hover:text-accent-fg md:hidden', onDark ? 'bg-white text-[#0C0C10]' : 'bg-fg text-bg')}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-bg px-6 pb-10 pt-32 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[{ label: 'Home', href: '/' }, ...nav].map((n, i) => (
                <motion.div key={n.href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }}>
                  <Link href={n.href} className="flex items-center justify-between border-b border-line/10 py-5 text-[2.4rem] font-semibold tracking-[-0.04em]">
                    <span className={active(n.href) ? 'serif-accent text-[2.7rem]' : ''}>{n.label}</span>
                    <ArrowUpRight className="h-6 w-6 text-muted" />
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto space-y-5">
              <a href={`mailto:${profile.email}`} className="block text-lg font-medium underline decoration-accent decoration-2 underline-offset-4">
                {profile.email}
              </a>
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-full border border-line/15 transition-colors duration-300 hover:bg-fg hover:text-bg">
                    <SocialGlyph icon={s.icon} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
