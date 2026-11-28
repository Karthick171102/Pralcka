import { cn } from '../../lib/utils'

export default function MediaFrame({ children, label, caption, className, bodyClassName, tone = 'dark' }) {
  return (
    <div
      className={cn(
        'corner-frame relative isolate overflow-hidden border',
        tone === 'dark'
          ? 'border-white/10 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950'
          : 'border-ink-900/10 bg-gradient-to-br from-steel-50 via-white to-steel-100',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 bg-grid bg-grid opacity-40',
          tone === 'dark' ? 'bg-grid-dark' : 'bg-grid-light',
        )}
      />
      {label ? (
        <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          <span
            className={cn(
              'font-mono text-[0.6rem] uppercase tracking-[0.16em]',
              tone === 'dark' ? 'text-steel-400' : 'text-steel-500',
            )}
          >
            {label}
          </span>
        </div>
      ) : null}
      <div className={cn('relative flex items-center justify-center p-4 sm:p-6', bodyClassName)}>
        {children}
      </div>
      {caption ? (
        <p
          className={cn(
            'relative border-t px-4 py-3 text-[0.68rem] leading-5 sm:px-6',
            tone === 'dark' ? 'border-white/10 text-steel-400' : 'border-ink-900/10 text-steel-500',
          )}
        >
          {caption}
        </p>
      ) : null}
    </div>
  )
}
