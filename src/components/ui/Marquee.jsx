import { cn } from '../../lib/utils'

export default function Marquee({ children, className, itemClassName }) {
  return (
    <div className={cn('marquee', className)}>
      <div className="marquee__track">
        <div className={cn('flex shrink-0 items-center', itemClassName)}>{children}</div>
        <div aria-hidden="true" className={cn('flex shrink-0 items-center', itemClassName)}>
          {children}
        </div>
      </div>
    </div>
  )
}
