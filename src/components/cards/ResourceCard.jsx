import { Link } from 'react-router-dom'
import { ArrowUpRight, Download } from 'lucide-react'
import Badge from '../ui/Badge'
import { cn } from '../../lib/utils'

export default function ResourceCard({ resource, className }) {
  return (
    <article
      className={cn(
        'group flex flex-col border border-ink-900/10 bg-white p-5 transition-all hover:border-ink-900/25 hover:shadow-card sm:p-6',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <Badge tone={resource.type === 'Article' ? 'steel' : 'amber'}>{resource.type}</Badge>
        <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel-400">{resource.meta}</span>
      </div>
      <h3 className="mt-4 font-display text-[1.05rem] font-semibold leading-snug text-ink-900">{resource.title}</h3>
      <p className="mt-2 flex-1 text-[0.82rem] leading-6 text-steel-600">{resource.description}</p>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink-900/10 pt-4">
        <span className="text-[0.68rem] text-steel-500">{resource.audience}</span>
        {resource.type === 'Article' ? (
          <Link
            to={`/resources#${resource.slug}`}
            className="inline-flex items-center gap-1.5 text-[0.76rem] font-medium text-ink-900 hover:text-amber-700"
          >
            Read note
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
          </Link>
        ) : (
          <Link
            to={`/contact?type=sales&interest=${resource.slug}`}
            className="inline-flex items-center gap-1.5 text-[0.76rem] font-medium text-ink-900 hover:text-amber-700"
          >
            <Download aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
            {resource.action}
          </Link>
        )}
      </div>
    </article>
  )
}
