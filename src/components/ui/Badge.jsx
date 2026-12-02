import { cn } from '../../lib/utils'

const tones = {
  brand: 'border-ink-900/25 text-ink-700',
  dark: 'border-cream-50/30 text-cream-100/80',
  outline: 'border-ink-900/25 text-ink-700',
  steel: 'border-ink-900/15 text-ink-500',
  solid: 'border-ink-950 bg-ink-950 text-cream-50',
  pending: 'border-gold-500/60 text-gold-700',
  success: 'border-emerald-700/40 text-emerald-800',
}

export default function Badge({ children, tone = 'outline', className, dot = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[0.58rem] uppercase leading-none tracking-[0.02em]',
        tones[tone] || tones.outline,
        className,
      )}
    >
      {dot ? <span aria-hidden="true" className="h-1 w-1 rounded-full bg-current" /> : null}
      {children}
    </span>
  )
}
