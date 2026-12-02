import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Plus } from 'lucide-react'
import MachineArt from '../art/MachineArt'
import { useCompare } from '../../lib/stores'
import { cn } from '../../lib/utils'

export default function ProductCard({ product, className }) {
  const compare = useCompare()
  const selected = compare.has(product.slug)
  const disabled = !selected && compare.isFull
  const capacity = product.highlights?.find((h) => h.label.toLowerCase().includes('capacity'))

  return (
    <article
      className={cn(
        'group flex flex-col border-t border-dashed border-ink-900/25 pt-4 transition-colors',
        className,
      )}
    >
      <div className="media-frame relative aspect-[16/9] w-full bg-clay">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-light bg-grid opacity-35" />
        <MachineArt
          variant={product.art || 'trackJaw'}
          decorative
          className="absolute inset-0 h-full w-full p-4 sm:p-6"
        />
        <button
          type="button"
          onClick={() => compare.toggle(product.slug)}
          disabled={disabled}
          aria-pressed={selected}
          title={disabled ? 'Compare limit reached — remove a machine first' : 'Add to comparison'}
          className={cn(
            'absolute right-3 top-3 inline-flex items-center gap-1.5 bg-cream-50/90 px-2.5 py-1.5 font-mono text-[0.56rem] uppercase text-ink-600 backdrop-blur transition-colors hover:text-ink-950',
            selected && 'text-gold-700',
            disabled && 'cursor-not-allowed opacity-40',
          )}
        >
          {selected ? <Check className="h-3 w-3" strokeWidth={2} /> : <Plus className="h-3 w-3" strokeWidth={2} />}
          {selected ? 'Added' : 'Compare'}
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-3 font-mono text-[0.6rem] uppercase text-ink-500">
          <span>{product.family}</span>
          <span>{product.mobility}</span>
        </div>
        <h3 className="mt-2 font-display text-[1.65rem] leading-none tracking-[-0.035em] text-ink-950">
          <Link to={`/products/${product.slug}`} className="transition-colors hover:text-gold-600">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-[0.84rem] leading-6 text-ink-600">{product.tagline}</p>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-dashed border-ink-900/20 pt-3">
          <div>
            <p className="font-mono text-[0.55rem] uppercase text-ink-400">
              {capacity ? 'Capacity' : 'Mobility'}
            </p>
            <p className="mt-1 font-mono text-[0.76rem] text-ink-800">
              {capacity ? `${capacity.value} TPH*` : product.mobility}
            </p>
          </div>
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] uppercase text-ink-900 transition-colors hover:text-gold-600"
          >
            View
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </article>
  )
}
