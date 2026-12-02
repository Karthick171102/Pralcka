import { cn } from '../../lib/utils'

/**
 * Editorial section head: dashed rule, mono bracket label, oversized
 * normal-weight heading. Optional intro sits in a second column, and an
 * action can be pinned to the baseline.
 */
export default function SectionHead({
  eyebrow,
  index,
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
        'border-t border-dashed pt-5',
        dark ? 'border-cream-50/25' : 'border-ink-900/30',
        className,
      )}
    >
      <div
        className={cn(
          'flex flex-col gap-y-4 sm:flex-row sm:items-start sm:justify-between',
          align === 'center' && 'sm:flex-col sm:items-center sm:text-center',
        )}
      >
        {eyebrow ? (
          <p
            className={cn(
              'font-mono text-[0.68rem] uppercase leading-5 tracking-[0.02em]',
              dark ? 'text-cream-200/60' : 'text-ink-500',
            )}
          >
            {index ? `[${String(index).padStart(2, '0')} — ${eyebrow}]` : `[${eyebrow}]`}
          </p>
        ) : null}
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>

      <div
        className={cn(
          'mt-8 grid gap-x-8 gap-y-6 lg:grid-cols-12',
          align === 'center' && 'text-center',
        )}
      >
        <div className={cn('lg:col-span-7', align === 'center' && 'lg:col-span-12')}>
          <Heading
            className={cn(
              'display-2 max-w-[18ch]',
              dark ? 'text-cream-50' : 'text-ink-950',
              align === 'center' && 'mx-auto',
            )}
          >
            {title}
          </Heading>
        </div>
        {intro ? (
          <div className={cn('lg:col-span-5 lg:pt-2', align === 'center' && 'lg:col-span-8 lg:col-start-3')}>
            <p
              className={cn(
                'max-w-xl text-[0.95rem] leading-[1.7]',
                dark ? 'text-cream-100/65' : 'text-ink-600',
              )}
            >
              {intro}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  )
}
