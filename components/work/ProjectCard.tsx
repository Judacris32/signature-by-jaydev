import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/content/site'

export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="relative aspect-[16/11] overflow-hidden rounded-4xl bg-soft">
        <Image
          src={project.cover}
          alt={`${project.title} preview`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 600px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-card/85 px-3 py-1 text-xs font-semibold backdrop-blur">{project.category}</span>
        <span className="absolute bottom-4 right-4 grid h-12 w-12 translate-y-3 place-items-center rounded-full bg-fg text-bg opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:bg-accent group-hover:text-accent-fg group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[1.35rem] font-semibold tracking-[-0.025em] transition-colors duration-300 group-hover:text-accent">{project.title}</h3>
          <p className="mt-1.5 line-clamp-2 max-w-md text-[0.97rem] text-muted">{project.summary}</p>
        </div>
        <span className="shrink-0 pt-1 text-sm text-muted">{project.year}</span>
      </div>
    </Link>
  )
}
