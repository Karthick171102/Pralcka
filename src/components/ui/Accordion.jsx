import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '../../lib/utils'

export default function Accordion({ items = [], defaultOpen = 0, className, tone = 'light' }) {
  const [open, setOpen] = useState(defaultOpen)
  const baseId = useId()
  const dark = tone === 'dark'

  return (
    <div className={cn('divide-y', dark ? 'divide-white/10' : 'divide-ink-900/10', className)}>
      {items.map((item, index) => {
        const isOpen = open === index
        const buttonId = `${baseId}-button-${index}`
        const panelId = `${baseId}-panel-${index}`
        return (
          <div key={item.q || item.title}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className={cn(
                  'flex w-full items-start justify-between gap-6 py-5 text-left transition-colors',
                  dark ? 'text-white hover:text-amber-300' : 'text-ink-900 hover:text-amber-700',
                )}
              >
                <span className="pr-2 font-display text-[1.02rem] font-medium leading-snug">
                  {item.q || item.title}
                </span>
                <span
                  className={cn(
                    'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                    dark ? 'border-white/20' : 'border-ink-900/15',
                    isOpen && 'rotate-45 border-amber-500 bg-amber-500 text-ink-950',
                  )}
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.8} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 pr-10"
            >
              <p className={cn('text-[0.93rem] leading-7', dark ? 'text-steel-300' : 'text-steel-600')}>
                {item.a || item.content}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
