import { Link } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
import { getProduct } from '../../data/products'
import { useCompare } from '../../lib/stores'

export default function CompareTray() {
  const compare = useCompare()
  if (!compare.count) return null

  const products = compare.items.map(getProduct).filter(Boolean)

  return (
    <div className="fixed inset-x-3 bottom-[72px] z-40 lg:inset-x-auto lg:bottom-6 lg:left-1/2 lg:w-[620px] lg:-translate-x-1/2">
      <div className="border border-white/15 bg-ink-950/95 p-3 shadow-2xl backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-steel-500">
            Compare ({compare.count}/3)
          </span>
          {products.map((product) => (
            <span
              key={product.slug}
              className="inline-flex items-center gap-1.5 border border-white/15 bg-white/5 py-1 pl-2 pr-1 text-[0.7rem] text-steel-200"
            >
              {product.name}
              <button
                type="button"
                onClick={() => compare.remove(product.slug)}
                aria-label={`Remove ${product.name} from comparison`}
                className="flex h-4 w-4 items-center justify-center rounded-full text-steel-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-2.5 w-2.5" strokeWidth={2.4} />
              </button>
            </span>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={compare.clear}
              className="px-2 text-[0.7rem] text-steel-400 hover:text-white"
            >
              Clear
            </button>
            <Link
              to="/compare"
              className="inline-flex items-center gap-1.5 rounded-sm bg-brand-500 px-3 py-2 text-[0.72rem] font-medium text-ink-950 hover:bg-brand-400"
            >
              Compare
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
