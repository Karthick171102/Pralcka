import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn, isExternalLink } from '../../lib/utils'

const variantClass = {
  primary: 'btn--ink',
  dark: 'btn--cream',
  outline: 'btn--ink',
  'outline-light': 'btn--cream',
  light: 'btn--cream',
  ghost: 'btn--ink',
  'ghost-light': 'btn--cream',
}

const sizeClass = {
  sm: 'btn--sm',
  md: '',
  lg: 'btn--lg',
}

function Shape() {
  return (
    <span aria-hidden="true" className="btn__shape">
      <span className="btn__border">
        <span />
        <span />
        <span />
      </span>
      <span className="btn__squares">
        <span />
        <span />
      </span>
      <span className="btn__border">
        <span />
        <span />
        <span />
      </span>
    </span>
  )
}

function Label({ children, Icon, ArrowIcon, showArrow }) {
  const content = (
    <>
      {Icon ? <Icon aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.6} /> : null}
      <span>{children}</span>
      {showArrow ? (
        <span className="btn__icon">
          <ArrowIcon aria-hidden="true" strokeWidth={1.6} />
        </span>
      ) : null}
    </>
  )

  return (
    <span className="btn__label">
      <span className="btn__roll">
        <span>{content}</span>
        <span aria-hidden="true">{content}</span>
      </span>
    </span>
  )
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
  const ArrowIcon = arrowIcon || ArrowRight
  const showArrow = arrow || Boolean(arrowIcon)
  const classes = cn(
    'btn group/btn',
    variantClass[variant] || variantClass.primary,
    sizeClass[size] || '',
    fullWidth && 'w-full',
    className,
  )

  const content = (
    <>
      <span className="btn__inner">
        <Label Icon={Icon} ArrowIcon={ArrowIcon} showArrow={showArrow}>
          {children}
        </Label>
        <Shape />
      </span>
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
