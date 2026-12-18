import type { Metadata } from 'next'
import { ArrowUpRight, Clock, MapPin } from 'lucide-react'
import { banners, contact, profile, socials } from '@/content/site'
import { plain } from '@/lib/accent'
import { PageBanner } from '@/components/ui/PageBanner'
import { Button } from '@/components/ui/Button'
import { CopyEmail } from '@/components/ui/CopyEmail'
import { SocialGlyph } from '@/components/ui/Icons'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Faq } from '@/components/ui/Faq'

export const metadata: Metadata = { title: 'Contact', description: plain(contact.intro) }

export default function ContactPage() {
  return (
    <>
      <PageBanner image={banners.contact} crumb="Contact" eyebrow="Contact" title={contact.headline} text={contact.intro} />

      <section className="wrap grid gap-5 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="relative isolate h-full overflow-hidden rounded-4xl bg-fg p-8 text-bg md:p-12 dark:bg-card dark:text-fg">
            <div aria-hidden className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-accent/40 blur-[90px]" />
            <p className="text-sm opacity-70">Email me directly</p>
            <a href={`mailto:${profile.email}`} className="mt-3 block break-all text-[clamp(1.6rem,3.6vw,2.6rem)] font-semibold tracking-[-0.03em] underline decoration-accent decoration-2 underline-offset-8 transition-colors duration-300 hover:text-accent">
              {profile.email}
            </a>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={`mailto:${profile.email}`} variant="accent">Send an email</Button>
              <CopyEmail tone="inverse" className="dark:border-line/15 dark:text-fg dark:hover:bg-fg dark:hover:text-bg" />
            </div>
            <div className="mt-10 grid gap-4 border-t border-bg/15 pt-7 text-sm sm:grid-cols-2 dark:border-line/10">
              <p className="flex items-center gap-2.5"><Clock className="h-4 w-4 text-accent" /> Replies within one working day</p>
              <p className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-accent" /> {profile.location}</p>
            </div>
          </div>
        </Reveal>
        <Stagger className="grid gap-3">
          {socials.map((s) => (
            <StaggerItem key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-3xl border border-line/10 bg-card p-5 transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-fg">
                <span className="flex items-center gap-4 font-semibold">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-fg/[0.06] transition-colors duration-300 group-hover:bg-accent-fg/20">
                    <SocialGlyph icon={s.icon} />
                  </span>
                  {s.label}
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="bg-soft py-20 md:py-28">
        <div className="wrap">
          <SectionHeader eyebrow="What happens next" title="Simple, from the *first* message" />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {contact.steps.map((s, i) => (
              <StaggerItem key={s.title} className="h-full">
                <div className="h-full rounded-3xl border border-line/[0.07] bg-card p-7 shadow-card">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-sm font-semibold text-accent-fg">{i + 1}</span>
                  <h3 className="mt-5 text-[1.2rem] font-semibold tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeader eyebrow="Questions" title="Good to *know*" />
        <Reveal delay={0.08}>
          <Faq items={contact.faqs} />
        </Reveal>
      </section>
    </>
  )
}
