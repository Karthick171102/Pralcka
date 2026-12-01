import { cn } from '../../lib/utils'

const tones = {
  brand: 'border-brand-500/40 bg-brand-100/70 text-brand-700',
  dark: 'border-white/15 bg-white/10 text-white',
  outline: 'border-ink-900/20 bg-transparent text-ink-800',
  steel: 'border-steel-200 bg-steel-50 text-steel-600',
  solid: 'border-brand-500 bg-brand-500 text-ink-950',
  pending: 'border-brand-600/40 bg-brand-500/10 text-brand-700',
  success: 'border-emerald-600/30 bg-emerald-50 text-emerald-700',
}

export default function Badge({ children, tone = 'outline', className, dot = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.6rem] font-medium uppercase tracking-[0.12em]',
        tones[tone] || tones.outline,
        className,
      )}
    >
      {dot ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" /> : null}
      {children}
    </span>
  )
}
