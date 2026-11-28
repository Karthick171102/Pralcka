import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import MachineArt from '../art/MachineArt'
import Badge from '../ui/Badge'
import { cn } from '../../lib/utils'

export default function ProjectCard({ project, className }) {
  return (
    <article
      id={project.id}
      className={cn(
        'group scroll-mt-28 overflow-hidden border border-ink-900/10 bg-white transition-shadow hover:shadow-lift',
        className,
      )}
    >
      <div className="relative h-[210px] overflow-hidden bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-40" />
        <MachineArt
          variant={project.art}
          decorative
          className="absolute inset-0 h-full w-full p-3 transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-4 top-4">
          <Badge tone="dark">{project.application}</Badge>
        </div>
        <div className="absolute right-4 top-4">
          <Badge tone="pending" dot>
            {project.status}
          </Badge>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-steel-500">
          <span>{project.location}</span>
          <span aria-hidden="true">·</span>
          <span>{project.machine}</span>
        </div>
        <h3 className="mt-2 font-display text-[1.15rem] font-semibold leading-snug text-ink-900">
          {project.title}
        </h3>
        <p className="mt-2 text-[0.82rem] leading-6 text-steel-600">{project.scope}</p>

        <dl className="mt-4 grid gap-2 border-t border-ink-900/10 pt-4">
          {project.outcomes.slice(0, 2).map((outcome) => (
            <div key={outcome.label} className="flex items-start justify-between gap-4 text-[0.78rem]">
              <dt className="text-steel-500">{outcome.label}</dt>
              <dd className="text-right font-medium text-ink-800">{outcome.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 flex items-start gap-2 text-[0.68rem] leading-5 text-steel-500">
          <Check aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0 text-amber-600" strokeWidth={2.2} />
          {project.note}
        </p>
      </div>
    </article>
  )
}

export function ProjectRow({ project }) {
  return (
    <Link
      to={`/projects#${project.id}`}
      className="group flex flex-col gap-2 border-b border-ink-900/10 py-5 transition-colors hover:bg-white sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-steel-500">
          {project.location} · {project.machine}
        </p>
        <p className="mt-1 font-display text-[1rem] font-medium text-ink-900">{project.title}</p>
      </div>
      <span className="inline-flex items-center gap-2 text-[0.78rem] text-amber-700">
        View profile
        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.8} />
      </span>
    </Link>
  )
}
