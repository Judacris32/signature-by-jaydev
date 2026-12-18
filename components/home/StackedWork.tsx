import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/content/site'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Button } from '@/components/ui/Button'

/** Featured projects as large cards that stack on top of each other as you scroll. */
export function StackedWork() {
  const featured = projects.filter((p) => p.featured).slice(0, 4)
  return (
    <section className="bg-soft py-20 md:py-28">
      <div className="wrap">
        <SectionHeader eyebrow="Selected work" title="Projects I’m *proud* of" action={<Button href="/work" variant="outline">All projects</Button>} />
        <div className="mt-12 md:mt-16">
          {featured.map((p, i) => (
            <div key={p.slug} className="sticky pb-6 md:pb-10" style={{ top: `${96 + i * 18}px` }}>
              <Link href={`/work/${p.slug}`} className="group grid overflow-hidden rounded-[2rem] border border-line/10 bg-card shadow-lift md:grid-cols-[1.35fr_1fr]">
                <div className="relative aspect-[16/11] overflow-hidden md:aspect-auto md:min-h-[460px]">
                  <Image src={p.cover} alt={`${p.title} preview`} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
                </div>
                <div className="flex flex-col p-7 md:p-10">
                  <div className="flex items-center justify-between text-sm text-muted">
                    <span className="rounded-full bg-accent-soft px-3 py-1 font-semibold text-accent">{p.category}</span>
                    <span>{p.year}</span>
                  </div>
                  <h3 className="mt-6 text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.035em] transition-colors duration-300 group-hover:text-accent">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
                  {p.results[0] && (
                    <div className="mt-7 flex gap-6 border-t border-line/10 pt-6">
                      {p.results.slice(0, 2).map((r) => (
                        <div key={r.label}>
                          <p className="text-[1.8rem] font-semibold leading-none tracking-[-0.04em]">{r.value}</p>
                          <p className="mt-1.5 text-sm text-muted">{r.label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold">
                    View case study
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-fg text-bg transition duration-500 group-hover:rotate-45 group-hover:bg-accent group-hover:text-accent-fg">
                      <ArrowUpRight className="h-[18px] w-[18px]" />
                    </span>
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
