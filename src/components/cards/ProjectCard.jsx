import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../lib/utils'

export default function ProjectCard({ project, index = 0, className }) {
  return (
    <article
      id={project.id}
      className={cn(
        'group grid scroll-mt-28 gap-6 border-t border-dashed border-ink-900/25 py-6 md:grid-cols-12',
        className,
      )}
    >
      <div className="md:col-span-3">
        <p className="font-mono text-[0.62rem] uppercase text-ink-400">
          [{String(index + 1).padStart(2, '0')}]
        </p>
        <p className="mt-3 font-mono text-[0.66rem] uppercase leading-5 text-ink-500">
          {project.location}
          <br />
          {project.application}
        </p>
      </div>
      <div className="md:col-span-6">
        <h3 className="font-display text-[1.75rem] leading-[1.05] tracking-[-0.035em] text-ink-950 transition-colors group-hover:text-gold-600">
          {project.title}
        </h3>
        <p className="mt-3 max-w-xl text-[0.88rem] leading-6 text-ink-600">{project.scope}</p>
        <p className="mt-4 font-mono text-[0.62rem] uppercase text-ink-400">{project.status}</p>
      </div>
      <div className="flex items-end justify-between gap-6 md:col-span-3 md:flex-col md:items-end">
        <div className="space-y-2 text-right">
          {project.outcomes.slice(0, 2).map((outcome) => (
            <div key={outcome.label}>
              <p className="font-mono text-[0.55rem] uppercase text-ink-400">{outcome.label}</p>
              <p className="text-[0.82rem] text-ink-800">{outcome.value}</p>
            </div>
          ))}
        </div>
        <Link
          to={`/projects#${project.id}`}
          aria-label={`View ${project.title}`}
          className="inline-flex h-10 w-10 items-center justify-center border border-ink-900/20 text-ink-800 transition-colors hover:border-gold-500 hover:text-gold-600"
        >
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.4} />
        </Link>
      </div>
    </article>
  )
}

export function ProjectRow({ project, index = 0 }) {
  return (
    <Link
      to={`/projects#${project.id}`}
      className="group grid gap-4 border-b border-dashed border-ink-900/20 py-5 transition-colors hover:text-gold-600 md:grid-cols-12"
    >
      <div className="flex items-baseline gap-4 md:col-span-4">
        <span className="font-mono text-[0.58rem] uppercase text-ink-400">
          [{String(index + 1).padStart(2, '0')}]
        </span>
        <div>
          <p className="font-mono text-[0.58rem] uppercase text-ink-500">
            {project.location} · {project.machine}
          </p>
          <p className="mt-1 font-display text-[1.15rem] leading-tight tracking-[-0.02em] text-ink-950">
            {project.title}
          </p>
        </div>
      </div>
      <p className="text-[0.82rem] leading-6 text-ink-600 md:col-span-6">{project.scope}</p>
      <span className="inline-flex items-center justify-end gap-2 font-mono text-[0.62rem] uppercase md:col-span-2">
        View
        <ArrowUpRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.5}
        />
      </span>
    </Link>
  )
}
