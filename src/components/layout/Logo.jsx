import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

export default function Logo({ tone = 'dark', className, compact = false }) {
  const onDark = tone === 'dark'

  return (
    <Link
      to="/"
      aria-label="Pralcka — home"
      className={cn('group inline-flex items-center gap-2.5', className)}
    >
      <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden="true">
        <circle cx="32" cy="32" r="31" fill="#00AEEF" />
        <path d="M20 14h10v23h16v10H20z" fill="#FFFFFF" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.5rem] font-extrabold leading-none tracking-[-0.02em]',
            onDark ? 'text-brand-400' : 'text-brand-500',
          )}
        >
          Pralcka
        </span>
        {!compact ? (
          <span
            className={cn(
              'mt-1 text-right font-display text-[0.56rem] font-semibold italic tracking-[0.02em]',
              onDark ? 'text-signal-400' : 'text-signal-500',
            )}
          >
            Name You Trust
          </span>
        ) : null}
      </span>
    </Link>
  )
}
