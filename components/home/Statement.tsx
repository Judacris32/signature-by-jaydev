'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { statement } from '@/content/site'
import { plain } from '@/lib/accent'

function Word({ w, accent, progress, range }: { w: string; accent: boolean; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity }} className={`inline-block ${accent ? 'serif-accent' : ''}`}>
      {w}&nbsp;
    </motion.span>
  )
}

/** A big sentence whose words light up one by one as you scroll past. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words: { w: string; accent: boolean }[] = []
  statement.split(/(\*[^*]+\*)/g).forEach((part) => {
    const accent = part.startsWith('*')
    part.replace(/\*/g, '').split(' ').filter(Boolean).forEach((w) => words.push({ w, accent }))
  })
  return (
    <section id="next" className="wrap py-24 md:py-36">
      <p className="eyebrow justify-center">What I believe</p>
      <p ref={ref} aria-label={plain(statement)} className="mx-auto mt-8 max-w-5xl text-center text-[clamp(1.9rem,4.4vw,3.6rem)] font-semibold leading-[1.15] tracking-[-0.035em]">
        {words.map((t, i) => (
          <Word key={i} w={t.w} accent={t.accent} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </p>
    </section>
  )
}
