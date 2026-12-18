import type { Metadata } from 'next'
import Image from 'next/image'
import { GraduationCap } from 'lucide-react'
import { about, banners, profile } from '@/content/site'
import { PageBanner } from '@/components/ui/PageBanner'
import { withAccent, plain } from '@/lib/accent'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ExperienceList } from '@/components/ui/ExperienceList'
import { Button } from '@/components/ui/Button'
import { CtaBanner } from '@/components/layout/CtaBanner'

export const metadata: Metadata = { title: 'About', description: plain(about.headline) }

export default function AboutPage() {
  return (
    <>
      <PageBanner image={banners.about} crumb="About" eyebrow="About" title={about.headline} />
      <section className="py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">My story</p>
            <h2 className="mt-5 text-h2 font-semibold text-balance">{withAccent(about.storyTitle)}</h2>
            <div className="mt-7 space-y-5 text-lead text-muted">
              {about.bio.map((p) => (
                <p key={p} className="text-pretty">{p}</p>
              ))}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Work with me</Button>
              {profile.resumeUrl && (
                <Button href={profile.resumeUrl} variant="outline" external>
                  Download CV
                </Button>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-4xl bg-soft shadow-lift lg:aspect-[5/6]">
              <Image src={profile.aboutPhoto || profile.portrait} alt={`${profile.name} at work`} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-soft py-20 md:py-28">
        <div className="wrap">
          <SectionHeader eyebrow="Skills" title="What I *bring* to a team" />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {about.skills.map((g) => (
              <StaggerItem key={g.group} className="h-full">
                <div className="h-full rounded-3xl border border-line/[0.07] bg-card p-7 shadow-card">
                  <h3 className="text-[1.15rem] font-semibold tracking-[-0.02em]">{g.group}</h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className="rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-medium text-accent">{s}</li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12">
            <p className="text-sm font-medium text-muted">Tools I use every day</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {about.tools.map((t) => (
                <li key={t} className="rounded-2xl border border-line/10 bg-card px-5 py-3 font-semibold transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg">{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <SectionHeader eyebrow="Experience" title="My *journey* so far" />
        <div className="mt-12">
          <ExperienceList />
        </div>
        <Stagger className="mt-14 grid gap-4 md:grid-cols-3">
          {about.education.map((e) => (
            <StaggerItem key={e.title}>
              <div className="flex gap-4 rounded-3xl border border-line/10 p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold leading-snug">{e.title}</h3>
                  <p className="mt-1 text-sm text-muted">{e.place} · {e.year}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="bg-soft py-20 md:py-28">
        <div className="wrap">
          <SectionHeader eyebrow="How I work" title="Three things you can *count* on" />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {about.values.map((v, i) => (
              <StaggerItem key={v.title} className="h-full">
                <div className="group h-full rounded-3xl border border-line/[0.07] bg-card p-7 shadow-card transition duration-500 hover:-translate-y-1.5 hover:border-accent/40">
                  <span className="font-serif text-5xl italic leading-none text-accent">0{i + 1}</span>
                  <h3 className="mt-5 text-[1.2rem] font-semibold tracking-[-0.02em]">{v.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{v.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <div className="pt-20 md:pt-28">
        <CtaBanner />
      </div>
    </>
  )
}
