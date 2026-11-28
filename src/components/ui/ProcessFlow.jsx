import { cn } from '../../lib/utils'

export default function ProcessFlow({ steps = [], className, tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <div className={cn('relative', className)}>
      <div
        aria-hidden="true"
        className={cn(
          'absolute left-0 right-0 top-[22px] hidden h-px md:block',
          dark ? 'bg-white/15' : 'bg-ink-900/15',
        )}
      />
      <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-5">
        {steps.map((step, index) => (
          <li key={step.title} className="relative">
            <div className="flex items-center gap-3 md:block">
              <span
                className={cn(
                  'relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-mono text-[0.72rem] font-medium',
                  dark
                    ? 'border-amber-500/50 bg-ink-950 text-amber-400'
                    : 'border-amber-500/50 bg-paper text-amber-700',
                )}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3
                className={cn(
                  'font-display text-[1.02rem] font-medium md:mt-4',
                  dark ? 'text-white' : 'text-ink-900',
                )}
              >
                {step.title}
              </h3>
            </div>
            <p className={cn('mt-2 pl-14 text-[0.84rem] leading-6 md:pl-0', dark ? 'text-steel-400' : 'text-steel-600')}>
              {step.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
