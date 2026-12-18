import { stats } from '@/content/site'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'

export function Stats() {
  return (
    <section className="wrap">
      <Stagger className="grid grid-cols-2 border-y border-line/10 md:grid-cols-4">
        {stats.map((s, i) => (
          <StaggerItem key={s.label} className={`px-2 py-8 md:px-6 md:py-10 ${i % 2 ? 'border-l border-line/10' : ''} ${i > 1 ? 'border-t border-line/10 md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}>
            <p className="text-[clamp(2.2rem,4vw,3.2rem)] font-semibold leading-none tracking-[-0.045em]">
              {s.value.replace(/[+×%]/g, '')}
              <span className="text-accent">{s.value.match(/[+×%]/g)?.join('')}</span>
            </p>
            <p className="mt-3 text-sm text-muted">{s.label}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
