import Image from 'next/image'
import { projects } from '@/content/site'

/** A slow ribbon of project images between sections. */
export function ImageMarquee() {
  const imgs = projects.flatMap((p) => [p.cover, p.gallery[0]]).filter(Boolean)
  const row = [...imgs, ...imgs]
  return (
    <section aria-hidden className="marquee-frame py-6">
      <ul className="flex w-max animate-marquee gap-5 pr-5">
        {row.map((src, i) => (
          <li key={src + i} className="relative h-48 w-72 shrink-0 overflow-hidden rounded-3xl bg-soft md:h-60 md:w-96">
            <Image src={src} alt="" fill sizes="384px" className="object-cover" />
          </li>
        ))}
      </ul>
    </section>
  )
}
