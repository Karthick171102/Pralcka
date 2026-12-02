import { cn } from '../../lib/utils'

export default function StepList({ steps = [], tone = 'light', className }) {
  const dark = tone === 'dark'

  return (
    <ol
      className={cn(
        'border-t border-dashed',
        dark ? 'border-cream-50/25' : 'border-ink-900/25',
        className,
      )}
    >
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={cn(
            'grid grid-cols-[auto_1fr] gap-4 border-b border-dashed py-4 first:pt-4',
            dark ? 'border-cream-50/20' : 'border-ink-900/20',
          )}
        >
          <span
            className={cn(
              'font-mono text-[0.6rem] uppercase tracking-[0.02em]',
              dark ? 'text-gold-300' : 'text-gold-600',
            )}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <p
              className={cn(
                'font-display text-[1.02rem] leading-snug tracking-[-0.02em]',
                dark ? 'text-cream-50' : 'text-ink-950',
              )}
            >
              {step.title}
            </p>
            {step.detail ? (
              <p
                className={cn(
                  'mt-1 text-[0.82rem] leading-[1.7]',
                  dark ? 'text-cream-100/55' : 'text-ink-600',
                )}
              >
                {step.detail}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
