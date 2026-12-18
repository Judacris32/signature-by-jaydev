import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/content/site'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { CtaBanner } from '@/components/layout/CtaBanner'
import { DarkBand } from '@/components/ui/DarkBand'
import { Breadcrumb } from '@/components/ui/Breadcrumb'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projects.find((x) => x.slug === params.slug)
  if (!p) return {}
  return { title: p.title, description: p.summary, openGraph: { images: [{ url: p.cover }] } }
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const i = projects.findIndex((x) => x.slug === params.slug)
  if (i < 0) notFound()
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]
  const facts = [
    { label: 'Client', value: p.client },
    { label: 'Role', value: p.role },
    { label: 'Year', value: p.year },
    { label: 'Services', value: p.services.join(', ') },
  ]

  return (
    <article>
      <header className="relative isolate overflow-hidden text-white">
        <DarkBand />
        <div className="wrap flex flex-col items-center pt-36 text-center md:pt-44">
          <Reveal>
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Work', href: '/work' }, { label: p.title }]} />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-white/65">{p.category} · {p.year}</p>
            <h1 className="mx-auto mt-5 max-w-4xl text-h1 font-semibold text-balance">{p.title}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lead text-white/70 text-pretty">{p.summary}</p>
          </Reveal>
          <Reveal delay={0.12} className="w-full">
            <dl className="mx-auto mt-10 grid max-w-4xl grid-cols-2 overflow-hidden rounded-3xl border border-white/12 bg-white/[0.05] text-left backdrop-blur md:grid-cols-4">
              {facts.map((f, k) => (
                <div key={f.label} className={`p-5 ${k % 2 ? 'border-l border-white/10' : ''} ${k > 1 ? 'border-t border-white/10 md:border-t-0' : ''} ${k === 2 ? 'md:border-l' : ''}`}>
                  <dt className="text-sm text-white/55">{f.label}</dt>
                  <dd className="mt-1.5 font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
            {p.liveUrl && (
              <div className="mt-8">
                <Button href={p.liveUrl} variant="accent">Visit live site</Button>
              </div>
            )}
          </Reveal>
          <Reveal delay={0.2} y={80} className="mt-14 w-full max-w-5xl md:mt-16">
            <div className="overflow-hidden rounded-t-[1.75rem] border border-b-0 border-white/15 bg-[#16161D] shadow-[0_-20px_80px_-20px_rgb(0_0_0/0.6)]">
              <div className="flex h-11 items-center gap-2 border-b border-white/10 px-4">
                <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                <span className="h-3 w-3 rounded-full bg-[#28C840]" />
              </div>
              <div className="relative aspect-[16/9]">
                <Image src={p.cover} alt={`${p.title} main screen`} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      <section className="wrap grid gap-8 py-20 md:grid-cols-[1fr_2fr] md:py-28">
        <Reveal>
          <p className="eyebrow">The challenge</p>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-[clamp(1.3rem,2.4vw,1.85rem)] font-medium leading-snug tracking-[-0.02em] text-pretty">{p.challenge}</p>
        </Reveal>
      </section>

      <section className="bg-soft py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">The approach</p>
            <h2 className="mt-4 text-h2 font-semibold">How we <span className="serif-accent">solved</span> it</h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {p.approach.map((a, k) => (
              <StaggerItem key={a.title} className="h-full">
                <div className="h-full rounded-3xl border border-line/[0.07] bg-card p-7 shadow-card">
                  <span className="text-sm font-semibold text-accent">Step {k + 1}</span>
                  <h3 className="mt-4 text-[1.25rem] font-semibold tracking-[-0.02em]">{a.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{a.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="wrap grid gap-5 py-20 md:grid-cols-2 md:py-28">
        {p.gallery.map((src, k) => (
          <Reveal key={src} delay={k * 0.08}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-4xl bg-soft">
              <Image src={src} alt={`${p.title} detail ${k + 1}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        ))}
      </section>

      <section className="wrap pb-20 md:pb-28">
        <Reveal>
          <p className="eyebrow">The results</p>
          <h2 className="mt-4 text-h2 font-semibold">What <span className="serif-accent">changed</span></h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
          {p.results.map((r) => (
            <StaggerItem key={r.label}>
              <div className="rounded-3xl border border-line/[0.07] bg-card p-8 shadow-card">
                <p className="text-[clamp(2.6rem,5vw,3.8rem)] font-semibold leading-none tracking-[-0.05em] text-accent">{r.value}</p>
                <p className="mt-3 text-muted">{r.label}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="wrap pb-20 md:pb-28">
        <Link href={`/work/${next.slug}`} className="group relative block overflow-hidden rounded-4xl bg-soft">
          <div className="grid items-center gap-6 p-6 md:grid-cols-[1fr_1.2fr] md:p-10">
            <div>
              <p className="eyebrow">Next project</p>
              <h2 className="mt-4 text-h2 font-semibold transition-colors duration-300 group-hover:text-accent">{next.title}</h2>
              <p className="mt-3 max-w-md text-muted">{next.summary}</p>
              <span className="mt-6 inline-grid h-12 w-12 place-items-center rounded-full bg-fg text-bg transition duration-500 group-hover:rotate-45 group-hover:bg-accent group-hover:text-accent-fg">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
              <Image src={next.cover} alt="" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]" />
            </div>
          </div>
        </Link>
      </section>
      <CtaBanner />
    </article>
  )
}
