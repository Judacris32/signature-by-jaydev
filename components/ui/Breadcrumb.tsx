import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-4 py-1.5 text-sm text-white/70 backdrop-blur-md">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight aria-hidden className="h-3.5 w-3.5 opacity-50" />}
            {c.href ? (
              <Link href={c.href} className="transition-colors duration-300 hover:text-white">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-white">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
