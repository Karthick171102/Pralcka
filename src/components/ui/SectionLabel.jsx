import { cn } from '../../lib/utils'

export function SectionLabel({ children, tone = 'light', className }) {
  return (
    <p
      className={cn(
        'font-mono text-[0.7rem] uppercase',
        tone === 'dark' ? 'text-cream-200/70' : 'text-ink-500',
        className,
      )}
    >
      {children}
    </p>
  )
}

export default SectionLabel
