import { Link } from 'react-router-dom'
import { ArrowRight, Check, Plus } from 'lucide-react'
import MachineArt from '../art/MachineArt'
import Badge from '../ui/Badge'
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
        'group relative flex flex-col overflow-hidden border border-ink-900/10 bg-white transition-all duration-300 hover:border-ink-900/25 hover:shadow-lift',
        className,
      )}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-40" />
        <Link
          to={`/products/${product.slug}`}
          className="relative block px-3 pt-8 transition-transform duration-500 group-hover:scale-[1.03]"
          tabIndex={-1}
          aria-hidden="true"
        >
          <MachineArt variant={product.art} decorative className="h-[168px] w-full" />
        </Link>
        <div className="absolute left-4 top-4">
          <Badge tone="dark">{product.family}</Badge>
        </div>
        <button
          type="button"
          onClick={() => compare.toggle(product.slug)}
          disabled={disabled}
          aria-pressed={selected}
          title={disabled ? 'Compare limit reached — remove a machine first' : 'Add to comparison'}
          className={cn(
            'absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] transition-colors',
            selected
              ? 'border-amber-500 bg-amber-500 text-ink-950'
              : 'border-white/20 bg-ink-950/70 text-steel-300 backdrop-blur hover:border-white/50 hover:text-white',
            disabled && 'cursor-not-allowed opacity-40',
          )}
        >
          {selected ? <Check className="h-3 w-3" strokeWidth={2.4} /> : <Plus className="h-3 w-3" strokeWidth={2.4} />}
          {selected ? 'Added' : 'Compare'}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-steel-500">{product.category}</p>
        <h3 className="mt-2 font-display text-[1.22rem] font-semibold leading-tight text-ink-900">
          <Link to={`/products/${product.slug}`} className="transition-colors hover:text-amber-700">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-[0.83rem] leading-6 text-steel-600">{product.tagline}</p>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-ink-900/10 pt-4">
          <div>
            <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-steel-500">
              {capacity ? 'Capacity' : 'Mobility'}
            </p>
            <p className="mt-0.5 font-display text-[1rem] font-semibold text-ink-900">
              {capacity ? `${capacity.value} TPH*` : product.mobility}
            </p>
          </div>
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-ink-900 transition-colors hover:text-amber-700"
          >
            View machine
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
          </Link>
        </div>
      </div>
    </article>
  )
}
