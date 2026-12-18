'use client'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { hero, profile, stats } from '@/content/site'
import { EASE } from '@/lib/motion'
import { plain } from '@/lib/accent'
import { Button } from '@/components/ui/Button'
import { Magnetic } from '@/components/ui/Magnetic'

/** Full-screen photo hero: cinematic overlay, centred headline, glass stats along the bottom. */
export function HeroImage() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 180])
  const fadeOut = useTransform(scrollY, [0, 500], [1, reduce ? 1 : 0.2])

  const words: { w: string; accent: boolean }[] = []
  hero.headline.split(/(\*[^*]+\*)/g).forEach((part) => {
    const accent = part.startsWith('*')
    part.replace(/\*/g, '').split(' ').filter(Boolean).forEach((w) => words.push({ w, accent }))
  })
  const fade = (d: number) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: EASE } })

  return (
    <section className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#0C0C10] text-white">
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <motion.div initial={{ scale: reduce ? 1 : 1.14 }} animate={{ scale: 1.02 }} transition={{ duration: 2.4, ease: EASE }} className="absolute inset-0">
          <Image src={hero.image} alt="" fill priority sizes="100vw" className="object-cover object-[70%_center]" />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(8_8_12/0.72)_0%,rgb(8_8_12/0.45)_40%,rgb(8_8_12/0.92)_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_45%,rgb(8_8_12/0.55),transparent_70%)]" />
      <div aria-hidden className="absolute -bottom-40 left-1/2 -z-10 h-80 w-[60rem] max-w-[160vw] -translate-x-1/2 rounded-full bg-accent/35 blur-[120px]" />

      <motion.div style={{ opacity: fadeOut }} className="wrap flex flex-1 flex-col items-center justify-center pb-10 pt-36 text-center">
        {profile.available && (
          <motion.p {...fade(0)} className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 py-1.5 pl-2 pr-4 text-sm font-medium backdrop-blur-md">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-400/20">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-emerald-400" />
            </span>
            {profile.availabilityText}
          </motion.p>
        )}
        <motion.p {...fade(0.1)} className="mt-7 text-sm font-semibold uppercase tracking-[0.24em] text-white/70">
          {profile.name} · {profile.role}
        </motion.p>
        <h1 className="mt-5 max-w-5xl text-display font-semibold text-balance" aria-label={plain(hero.headline)}>
          {words.map((t, i) => (
            <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className={`inline-block ${t.accent ? 'serif-accent-hero' : ''}`}
                initial={{ y: reduce ? 0 : '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.2 + i * 0.05, ease: EASE }}
              >
                {t.w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p {...fade(0.6)} className="mt-7 max-w-2xl text-lead text-white/75 text-pretty">
          {hero.intro}
        </motion.p>
        <motion.div {...fade(0.75)} className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Magnetic>
            <Button href={hero.primaryCta.href} variant="accent" className="w-full sm:w-auto">
              {hero.primaryCta.label}
            </Button>
          </Magnetic>
          <Magnetic>
            <Button href={hero.secondaryCta.href} variant="glass" className="w-full sm:w-auto">
              {hero.secondaryCta.label}
            </Button>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.div {...fade(1)} className="wrap pb-8">
        <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/15 bg-white/[0.07] backdrop-blur-md md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-5 py-5 md:px-7 ${i % 2 ? 'border-l border-white/10' : ''} ${i > 1 ? 'border-t border-white/10 md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}>
              <p className="text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-none tracking-[-0.04em]">{s.value}</p>
              <p className="mt-2 text-[0.82rem] text-white/65">{s.label}</p>
            </div>
          ))}
        </div>
        <a href="#next" className="mx-auto mt-6 hidden w-fit items-center gap-2 text-sm text-white/60 transition-colors duration-300 hover:text-white md:flex">
          <ArrowDown className="h-4 w-4 animate-bounce" /> Scroll
        </a>
      </motion.div>
    </section>
  )
}
