import { experience } from '@/content/site'
import { Stagger, StaggerItem } from './Reveal'

/** Roles as rows: period, role and company, and a short line about each. */
export function ExperienceList() {
  return (
    <Stagger className="border-t border-line/10">
      {experience.map((e) => (
        <StaggerItem key={e.role + e.period}>
          <div className="group grid gap-2 border-b border-line/10 py-7 transition-colors duration-500 hover:bg-fg/[0.025] md:grid-cols-[180px_1fr_1.1fr] md:gap-8 md:px-4">
            <p className="text-sm font-medium text-muted md:pt-1">{e.period}</p>
            <div>
              <h3 className="text-[1.2rem] font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-accent">{e.role}</h3>
              <p className="mt-1 text-muted">{e.company}</p>
            </div>
            <p className="leading-relaxed text-muted md:pt-1">{e.text}</p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  )
}
