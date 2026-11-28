import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

export default function Logo({ tone = 'dark', className, compact = false }) {
  const light = tone === 'dark' // "dark" tone means the logo sits on a dark surface
  return (
    <Link
      to="/"
      aria-label="Pralcka Machinery — home"
      className={cn('group inline-flex items-center gap-3', className)}
    >
      <svg
        viewBox="0 0 44 44"
        className="h-10 w-10 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        <rect x="0.75" y="0.75" width="42.5" height="42.5" rx="3" stroke={light ? 'rgba(255,255,255,0.22)' : 'rgba(8,10,11,0.18)'} />
        <path d="M10 32 L16 12 H23 L17 32 Z" fill="#F2A11D" />
        <path d="M20 32 L26 12 H33 L27 32 Z" fill={light ? '#F6F5F1' : '#0C0F11'} opacity="0.92" />
        <path d="M31 32 L34 22 H39 L36 32 Z" fill={light ? '#F6F5F1' : '#0C0F11'} opacity="0.45" />
        <path d="M9 36 H35" stroke="#F2A11D" strokeWidth="1.5" opacity="0.8" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.28rem] font-extrabold tracking-[0.14em]',
            light ? 'text-white' : 'text-ink-950',
          )}
        >
          PRALCKA
        </span>
        {!compact ? (
          <span
            className={cn(
              'mt-1.5 font-mono text-[0.5rem] uppercase tracking-[0.24em]',
              light ? 'text-steel-400' : 'text-steel-500',
            )}
          >
            Machinery Manufacturing
          </span>
        ) : null}
      </span>
    </Link>
  )
}
