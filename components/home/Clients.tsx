import { clients } from '@/content/site'

const STYLES = ['font-bold tracking-[-0.04em]', 'font-serif italic text-[1.6rem]', 'font-semibold uppercase tracking-[0.2em] text-base', 'font-medium tracking-[-0.02em]', 'font-extrabold tracking-[-0.05em]', 'font-serif text-[1.5rem]', 'font-semibold tracking-[0.02em]']

/** "Trusted by" strip that slides gently. Empty the clients list to hide it. */
export function Clients() {
  if (!clients.length) return null
  const row = [...clients, ...clients]
  return (
    <section className="py-14 md:py-16" aria-label="Clients">
      <p className="wrap text-center text-sm text-muted">Trusted by teams at</p>
      <div className="marquee-frame mask-fade-x mt-7">
        <ul className="flex w-max animate-marquee items-center gap-14 pr-14 md:gap-20 md:pr-20">
          {row.map((c, i) => (
            <li key={c + i} aria-hidden={i >= clients.length} className={`whitespace-nowrap text-[1.35rem] text-fg/45 ${STYLES[i % STYLES.length]}`}>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
