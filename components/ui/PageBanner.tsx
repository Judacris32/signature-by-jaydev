'use client'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE } from '@/lib/motion'
import { Breadcrumb } from './Breadcrumb'

/** Inner-page hero: full-bleed photo with a cinematic overlay, breadcrumb, label, title and intro, all centred. */
export function PageBanner({ image, eyebrow, title, text, crumb, children }: { image: string; eyebrow: string; title: string; text?: string; crumb: string; children?: ReactNode }) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 130])
  const words: { w: string; accent: boolean }[] = []
  title.split(/(\*[^*]+\*)/g).forEach((part) => {
    const accent = part.startsWith('*')
    part.replace(/\*/g, '').split(' ').filter(Boolean).forEach((w) => words.push({ w, accent }))
  })
  const f = (d: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: EASE } })
  return (
    <section className="grain relative isolate flex min-h-[72svh] items-center overflow-hidden bg-[#0C0C10] text-white md:min-h-[78vh]">
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <motion.div initial={{ scale: reduce ? 1 : 1.12 }} animate={{ scale: 1.02 }} transition={{ duration: 2.2, ease: EASE }} className="absolute inset-0">
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(8_8_12/0.8)_0%,rgb(8_8_12/0.58)_50%,rgb(8_8_12/0.94)_100%)]" />
      <div aria-hidden className="absolute -bottom-40 left-1/2 -z-10 h-72 w-[50rem] max-w-[150vw] -translate-x-1/2 rounded-full bg-accent/30 blur-[110px]" />
      <div className="wrap flex flex-col items-center pb-20 pt-36 text-center md:pt-44">
        <motion.div {...f(0)}>
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: crumb }]} />
        </motion.div>
        <motion.p {...f(0.08)} className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-white/70">{eyebrow}</motion.p>
        <h1 className="mt-5 max-w-4xl text-h1 font-semibold text-balance">
          {words.map((t, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span className={`inline-block ${t.accent ? 'serif-accent-hero' : ''}`} initial={{ y: reduce ? 0 : '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.15 + i * 0.05, ease: EASE }}>
                {t.w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        {text && <motion.p {...f(0.45)} className="mt-6 max-w-2xl text-lead text-white/75 text-pretty">{text}</motion.p>}
        {children && <motion.div {...f(0.6)} className="mt-9 w-full">{children}</motion.div>}
      </div>
    </section>
  )
}
