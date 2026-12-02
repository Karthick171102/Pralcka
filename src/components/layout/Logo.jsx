import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

export default function Logo({ tone = 'dark', className, compact = false }) {
  const onDark = tone === 'dark'

  return (
    <Link
      to="/"
      aria-label="Pralcka — home"
      className={cn('group inline-flex items-center gap-3', className)}
    >
      <svg viewBox="0 0 64 64" className="h-8 w-8 shrink-0" aria-hidden="true">
        <circle cx="32" cy="32" r="31" fill="#00AEEF" />
        <path d="M20 14h10v23h16v10H20z" fill="#FFFFFF" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.4rem] leading-none tracking-[-0.04em]',
            onDark ? 'text-cream-50' : 'text-ink-950',
          )}
        >
          Pralcka
        </span>
        {!compact ? (
          <span
            className={cn(
              'mt-1.5 font-mono text-[0.48rem] uppercase leading-none tracking-[0.2em]',
              onDark ? 'text-cream-200/60' : 'text-ink-500',
            )}
          >
            Crushing &amp; Screening
          </span>
        ) : null}
      </span>
    </Link>
  )
}
