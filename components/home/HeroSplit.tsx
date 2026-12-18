'use client'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { MapPin, Sparkles } from 'lucide-react'
import { hero, profile, stats } from '@/content/site'
import { EASE } from '@/lib/motion'
import { plain } from '@/lib/accent'
import { Button } from '@/components/ui/Button'

/** Splits the headline into words; words inside *stars* get the italic accent. */
function Headline() {
  const reduce = useReducedMotion()
  const words: { w: string; accent: boolean }[] = []
  hero.headline.split(/(\*[^*]+\*)/g).forEach((part) => {
    const accent = part.startsWith('*')
    part.replace(/\*/g, '').split(' ').filter(Boolean).forEach((w) => words.push({ w, accent }))
  })
  return (
    <h1 className="text-display font-semibold text-balance" aria-label={plain(hero.headline)}>
      {words.map((t, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${t.accent ? 'serif-accent' : ''}`}
            initial={{ y: reduce ? 0 : '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.15 + i * 0.05, ease: EASE }}
          >
            {t.w}&nbsp;
          </motion.span>
        </span>
      ))}
    </h1>
  )
}

export function HeroSplit() {
  const fade = (d: number) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: EASE } })
  return (
    <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[38rem] w-[38rem] rounded-full bg-accent/15 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/2 -z-10 h-[30rem] w-[30rem] rounded-full bg-accent-soft blur-[120px] dark:bg-accent/10" />
      <div className="wrap grid items-end gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <div>
          {profile.available && (
            <motion.p {...fade(0)} className="inline-flex items-center gap-2.5 rounded-full border border-line/10 bg-card/70 py-1.5 pl-2 pr-4 text-sm font-medium shadow-card backdrop-blur">
              <span className="relative grid h-6 w-6 place-items-center rounded-full bg-emerald-500/15">
                <span className="h-2 w-2 animate-pulse-dot rounded-full bg-emerald-500" />
              </span>
              {profile.availabilityText}
            </motion.p>
          )}
          <div className="mt-7">
            <Headline />
          </div>
          <motion.p {...fade(0.55)} className="mt-7 max-w-xl text-lead text-muted text-pretty">
            {hero.intro}
          </motion.p>
          <motion.div {...fade(0.7)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
          <motion.p {...fade(0.85)} className="mt-8 flex items-center gap-2 text-sm text-muted">
            <MapPin className="h-4 w-4 text-accent" /> {profile.location}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-4xl bg-soft shadow-lift">
            <Image src={profile.portrait} alt={`Portrait of ${profile.name}`} fill priority sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/15 p-3 text-white backdrop-blur-md">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-fg">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="text-sm leading-snug">
                <span className="block font-semibold">{profile.name}</span>
                <span className="text-white/80">{profile.role}</span>
              </span>
            </div>
          </div>
          {stats[1] && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
              className="absolute -left-4 top-8 rounded-2xl border border-line/10 bg-card px-4 py-3 shadow-lift sm:-left-8"
            >
              <span className="block text-2xl font-semibold tracking-[-0.03em]">{stats[1].value}</span>
              <span className="text-xs text-muted">{stats[1].label}</span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
