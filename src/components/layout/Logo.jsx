import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

export default function Logo({ tone = 'dark', className, compact = false }) {
  return (
    <Link
      to="/"
      aria-label="Pralcka — home"
      className={cn('group inline-flex items-center', className)}
    >
      <img
        src="/media/pralcka-logo.svg"
        alt=""
        aria-hidden="true"
        width="304"
        height="67"
        className={cn(
          'block w-auto shrink-0',
          compact ? 'h-8 sm:h-9' : 'h-9 sm:h-10',
        )}
        draggable="false"
      />
    </Link>
  )
}
