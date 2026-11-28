import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { cn } from '../../lib/utils'

export default function Breadcrumbs({ items = [], tone = 'light', className }) {
  const dark = tone === 'dark'
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cn('flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.66rem] uppercase tracking-[0.12em]', dark ? 'text-steel-400' : 'text-steel-500')}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={`${item.name}-${index}`} className="flex items-center gap-2">
              {index > 0 ? (
                <ChevronRight aria-hidden="true" className={cn('h-3 w-3', dark ? 'text-steel-600' : 'text-steel-400')} />
              ) : null}
              {isLast || !item.to ? (
                <span aria-current="page" className={dark ? 'text-steel-200' : 'text-ink-700'}>
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={cn('transition-colors', dark ? 'hover:text-amber-400' : 'hover:text-amber-700')}
                >
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
