import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

export default function Breadcrumbs({ items = [], tone = 'light', className }) {
  const dark = tone === 'dark'
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={cn(
          'flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.64rem] uppercase leading-5 tracking-[0.02em]',
          dark ? 'text-cream-200/55' : 'text-ink-500',
        )}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={`${item.name}-${index}`} className="flex items-center gap-2">
              {index > 0 ? (
                <span aria-hidden="true" className={dark ? 'text-cream-200/25' : 'text-ink-300'}>
                  /
                </span>
              ) : null}
              {isLast || !item.to ? (
                <span aria-current="page" className={dark ? 'text-cream-50' : 'text-ink-900'}>
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={cn(
                    'transition-colors',
                    dark ? 'hover:text-cream-50' : 'hover:text-gold-600',
                  )}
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
