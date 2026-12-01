import { cn } from '../../lib/utils'

export default function StepList({ steps = [], tone = 'light', className }) {
  const dark = tone === 'dark'

  return (
    <ol className={cn('divide-y', dark ? 'divide-white/10' : 'divide-ink-900/10', className)}>
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
          <span
            className={cn(
              'shrink-0 font-mono text-[0.62rem] tracking-[0.12em]',
              dark ? 'text-brand-400' : 'text-brand-700',
            )}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <p className={cn('font-display text-[0.92rem] font-semibold', dark ? 'text-white' : 'text-ink-900')}>
              {step.title}
            </p>
            {step.detail ? (
              <p className={cn('mt-1 text-[0.8rem] leading-6', dark ? 'text-steel-400' : 'text-steel-600')}>
                {step.detail}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
