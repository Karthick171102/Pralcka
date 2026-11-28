import { cn } from '../../lib/utils'

export default function SectionHead({
  eyebrow,
  title,
  intro,
  tone = 'light',
  align = 'left',
  action,
  className,
  as: Heading = 'h2',
}) {
  const dark = tone === 'dark'
  return (
    <div
      className={cn(
        'flex flex-col gap-6',
        action && 'md:flex-row md:items-end md:justify-between',
        align === 'center' && 'items-center text-center md:flex-col md:items-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow ? (
          <div className={cn('mb-4 flex items-center gap-3', align === 'center' && 'justify-center')}>
            <span aria-hidden="true" className="h-px w-7 bg-amber-500" />
            <span className={dark ? 'eyebrow-dark' : 'eyebrow'}>{eyebrow}</span>
          </div>
        ) : null}
        <Heading className={cn('display-2', dark ? 'text-white' : 'text-ink-900')}>{title}</Heading>
        {intro ? (
          <p className={cn('mt-5 max-w-xl', dark ? 'text-steel-300' : 'lead')}>{intro}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
