import Image from 'next/image'
import { services } from '@/content/site'
import { SERVICE_ICONS } from '@/components/ui/Icons'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal'
import { DarkBand } from '@/components/ui/DarkBand'

/** Photo-led service cards on the dark band. */
export function Services() {
  return (
    <section className="relative isolate overflow-hidden py-20 text-white md:py-28">
      <DarkBand />
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center !text-white/60">What I do</p>
          <h2 className="mt-4 text-h2 font-semibold text-balance">
            Services that take you from <span className="serif-accent-hero">idea</span> to launch
          </h2>
          <p className="mt-5 text-lead text-white/65">Hire me for one part of the journey, or all of it.</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = SERVICE_ICONS[s.icon]
            return (
              <StaggerItem key={s.title} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition duration-500 hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/[0.07]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0C0C10]/70 to-transparent" />
                    <span className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-2xl bg-accent text-accent-fg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="flex items-center gap-3 text-[1.2rem] font-semibold tracking-[-0.02em]">
                      <span aria-hidden className="h-5 w-1 rounded-full bg-accent" />
                      {s.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-white/65">{s.text}</p>
                  </div>
                </article>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
