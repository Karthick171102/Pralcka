import { Link } from 'react-router-dom'
import { ArrowUpRight, Download } from 'lucide-react'
import Badge from '../ui/Badge'
import { cn } from '../../lib/utils'

export default function ResourceCard({ resource, index = 0, className }) {
  return (
    <article
      className={cn(
        'group flex flex-col border-t border-dashed border-ink-900/25 pt-4 transition-colors',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-[0.6rem] uppercase text-ink-400">
          [{String(index + 1).padStart(2, '0')}] {resource.type}
        </span>
        <span className="font-mono text-[0.58rem] uppercase text-ink-400">{resource.meta}</span>
      </div>
      <h3 className="mt-4 font-display text-[1.4rem] leading-[1.1] tracking-[-0.03em] text-ink-950">
        {resource.title}
      </h3>
      <p className="mt-3 flex-1 text-[0.84rem] leading-6 text-ink-600">{resource.description}</p>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-dashed border-ink-900/20 pt-3">
        <span className="font-mono text-[0.6rem] uppercase text-ink-400">{resource.audience}</span>
        {resource.type === 'Article' ? (
          <Link
            to={`/resources#${resource.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase text-ink-900 transition-colors hover:text-gold-600"
          >
            Read
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        ) : (
          <Link
            to={`/contact?type=sales&interest=${resource.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase text-ink-900 transition-colors hover:text-gold-600"
          >
            <Download aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
            {resource.action}
          </Link>
        )}
      </div>
    </article>
  )
}
