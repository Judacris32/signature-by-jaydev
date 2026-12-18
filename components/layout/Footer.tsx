import Link from 'next/link'
import { nav, profile, socials } from '@/content/site'
import { SocialGlyph } from '@/components/ui/Icons'
import { AccentSwitcher } from './AccentSwitcher'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line/10">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <Link href="/" className="text-xl font-semibold tracking-[-0.02em]">
            {profile.name}
          </Link>
          <p className="mt-3 max-w-xs text-muted">{profile.role}. {profile.location}.</p>
          <a href={`mailto:${profile.email}`} className="mt-6 inline-block text-lg font-medium underline decoration-accent decoration-2 underline-offset-[6px] transition-colors duration-300 hover:text-accent">
            {profile.email}
          </a>
        </div>
        <div>
          <p className="eyebrow">Pages</p>
          <ul className="mt-5 space-y-3">
            {[{ label: 'Home', href: '/' }, ...nav].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="group relative inline-block text-fg/80 transition-colors duration-300 hover:text-accent">
                  {n.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Elsewhere</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-full border border-line/15 text-fg/80 transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-fg">
                  <SocialGlyph icon={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-col gap-5 border-t border-line/10 py-7 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>
        <AccentSwitcher />
      </div>
    </footer>
  )
}
