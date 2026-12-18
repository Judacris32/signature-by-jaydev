import Image from 'next/image'
import { banners, profile } from '@/content/site'
import { Button } from '@/components/ui/Button'
import { CopyEmail } from '@/components/ui/CopyEmail'
import { Reveal } from '@/components/ui/Reveal'
import { Magnetic } from '@/components/ui/Magnetic'

/** Contained call-to-action card with a photo background, shown at the end of most pages. */
export function CtaBanner() {
  return (
    <section className="wrap pb-20 md:pb-28">
      <Reveal>
        <div className="grain relative isolate overflow-hidden rounded-[2.25rem] bg-[#0C0C10] px-6 py-20 text-center text-white md:px-16 md:py-28">
          <Image src={banners.cta} alt="" fill sizes="(min-width: 1280px) 1180px, 100vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(8_8_12/0.78),rgb(8_8_12/0.62)_50%,rgb(8_8_12/0.9))]" />
          <div aria-hidden className="absolute -bottom-32 left-1/2 -z-10 h-80 w-[44rem] max-w-[140%] -translate-x-1/2 rounded-full bg-accent/40 blur-[110px]" />
          <p className="eyebrow justify-center !text-white/65">Let’s work together</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-h1 font-semibold text-balance">
            Have a project in mind? <span className="serif-accent-hero">Let’s make it real.</span>
          </h2>
          <a href={`mailto:${profile.email}`} className="mt-8 inline-block text-[clamp(1.2rem,2.6vw,1.8rem)] font-medium underline decoration-[rgb(var(--accent-hero))] decoration-2 underline-offset-8 transition-colors duration-300 hover:text-[rgb(var(--accent-hero))]">
            {profile.email}
          </a>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Magnetic>
              <Button href="/contact" variant="accent">Start a project</Button>
            </Magnetic>
            <CopyEmail tone="glass" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
