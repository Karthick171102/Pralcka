import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '../../lib/utils'

export default function Accordion({ items = [], defaultOpen = 0, className, tone = 'light' }) {
  const [open, setOpen] = useState(defaultOpen)
  const baseId = useId()
  const dark = tone === 'dark'

  return (
    <div
      className={cn(
        'border-t border-dashed',
        dark ? 'border-cream-50/25' : 'border-ink-900/25',
        className,
      )}
    >
      {items.map((item, index) => {
        const isOpen = open === index
        const buttonId = `${baseId}-button-${index}`
        const panelId = `${baseId}-panel-${index}`
        return (
          <div
            key={item.q || item.title}
            className={cn('border-b border-dashed', dark ? 'border-cream-50/20' : 'border-ink-900/20')}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className={cn(
                  'group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors',
                  dark ? 'text-cream-50 hover:text-gold-300' : 'text-ink-950 hover:text-gold-600',
                )}
              >
                <span className="flex items-baseline gap-4">
                  <span
                    className={cn(
                      'shrink-0 font-mono text-[0.6rem] uppercase',
                      dark ? 'text-cream-200/45' : 'text-ink-400',
                    )}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-[1.08rem] leading-snug tracking-[-0.02em] sm:text-[1.2rem]">
                    {item.q || item.title}
                  </span>
                </span>
                <span
                  className={cn(
                    'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border transition-all duration-500',
                    dark ? 'border-cream-50/25' : 'border-ink-900/25',
                    isOpen && 'rotate-45 border-transparent bg-gold-400 text-ink-950',
                  )}
                  aria-hidden="true"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 pl-9 pr-10"
            >
              <p
                className={cn(
                  'max-w-2xl text-[0.9rem] leading-[1.75]',
                  dark ? 'text-cream-100/60' : 'text-ink-600',
                )}
              >
                {item.a || item.content}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
