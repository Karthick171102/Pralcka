import { cn } from '../../lib/utils'

export default function ProcessFlow({ steps = [], className, tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <div className={cn('relative', className)}>
      <div
        aria-hidden="true"
        className={cn(
          'absolute left-0 right-0 top-[13px] hidden h-px md:block',
          dark ? 'bg-cream-50/20' : 'bg-ink-900/20',
        )}
      />
      <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-5">
        {steps.map((step, index) => (
          <li key={step.title} className="relative">
            <div className="flex items-center gap-3 md:block">
              <span
                className={cn(
                  'relative z-10 flex h-7 w-7 shrink-0 items-center justify-center border font-mono text-[0.58rem] uppercase',
                  dark
                    ? 'border-cream-50/30 bg-ink-950 text-gold-300'
                    : 'border-ink-900/30 bg-cream-50 text-gold-700',
                )}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3
                className={cn(
                  'font-display text-[1.05rem] leading-snug tracking-[-0.02em] md:mt-4',
                  dark ? 'text-cream-50' : 'text-ink-950',
                )}
              >
                {step.title}
              </h3>
            </div>
            <p
              className={cn(
                'mt-2 pl-10 text-[0.84rem] leading-6 md:pl-0',
                dark ? 'text-cream-100/55' : 'text-ink-600',
              )}
            >
              {step.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
