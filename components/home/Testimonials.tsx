import Image from 'next/image'
import { testimonials } from '@/content/site'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'

export function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="bg-soft py-20 md:py-28">
      <div className="wrap">
        <SectionHeader eyebrow="Kind words" title="What clients *say*" />
        <Stagger className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.name} className="h-full">
              <figure className="flex h-full flex-col rounded-3xl border border-line/[0.07] bg-card p-7 shadow-card transition duration-500 hover:-translate-y-1.5">
                <span aria-hidden className="font-serif text-6xl leading-none text-accent">“</span>
                <blockquote className="mt-2 flex-1 text-[1.06rem] leading-relaxed">{t.quote}</blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-line/10 pt-5">
                  {t.photo ? (
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-accent/30">
                      <Image src={t.photo} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                  ) : (
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
                      {t.name.split(' ').map((w) => w[0]).join('')}
                    </span>
                  )}
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="text-sm text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
