import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { cn, isExternalLink } from '../../lib/utils'

const base =
  'group/btn inline-flex items-center justify-center gap-2.5 rounded-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-45'

const variants = {
  primary:
    'bg-brand-500 text-ink-950 hover:bg-brand-400 active:bg-brand-600 shadow-[0_1px_0_rgba(255,255,255,0.25)_inset]',
  dark: 'bg-ink-900 text-white hover:bg-ink-800 active:bg-ink-950',
  outline:
    'border border-ink-900/25 bg-transparent text-ink-900 hover:border-ink-900 hover:bg-ink-900 hover:text-white',
  'outline-light':
    'border border-white/25 bg-transparent text-white hover:border-white/60 hover:bg-white/10',
  light: 'bg-white text-ink-900 hover:bg-steel-100',
  ghost: 'bg-transparent text-ink-900 hover:bg-ink-900/5',
  'ghost-light': 'bg-transparent text-white hover:bg-white/10',
}

const sizes = {
  sm: 'px-3.5 py-2 text-[0.82rem]',
  md: 'px-5 py-3 text-[0.92rem]',
  lg: 'px-6 py-3.5 text-[0.97rem]',
}

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  arrow = false,
  arrowIcon,
  icon: Icon,
  className,
  fullWidth = false,
  type = 'button',
  ...props
}) {
  const ArrowIcon = arrowIcon || ArrowUpRight
  const showArrow = arrow || Boolean(arrowIcon)

  const classes = cn(
    base,
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    fullWidth && 'w-full',
    className,
  )

  const content = (
    <>
      {Icon ? <Icon aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.8} /> : null}
      <span>{children}</span>
      {showArrow ? (
        <ArrowIcon
          aria-hidden="true"
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
          strokeWidth={1.8}
        />
      ) : null}
    </>
  )

  if (to) {
    if (isExternalLink(to)) {
      return (
        <a href={to} className={classes} {...props}>
          {content}
        </a>
      )
    }
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  )
}
