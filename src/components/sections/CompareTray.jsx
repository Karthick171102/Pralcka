import { Link } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
import { getProduct } from '../../data/products'
import { useCompare } from '../../lib/stores'

export default function CompareTray() {
  const compare = useCompare()
  if (!compare.count) return null

  const products = compare.items.map(getProduct).filter(Boolean)

  return (
    <div className="fixed inset-x-3 bottom-[68px] z-40 lg:inset-x-auto lg:bottom-6 lg:left-1/2 lg:w-[660px] lg:-translate-x-1/2">
      <div className="border border-ink-900/25 bg-cream-50/97 p-3 text-ink-900 shadow-[0_24px_60px_-30px_rgba(16,16,16,0.55)] backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[0.56rem] uppercase tracking-[0.02em] text-ink-500">
            Compare ({compare.count}/3)
          </span>
          {products.map((product) => (
            <span
              key={product.slug}
              className="inline-flex items-center gap-1.5 border border-ink-900/20 py-1 pl-2 pr-1 text-[0.7rem] text-ink-700"
            >
              {product.name}
              <button
                type="button"
                onClick={() => compare.remove(product.slug)}
                aria-label={`Remove ${product.name} from comparison`}
                className="flex h-4 w-4 items-center justify-center text-ink-400 transition-colors hover:text-ink-950"
              >
                <X className="h-2.5 w-2.5" strokeWidth={2.2} />
              </button>
            </span>
          ))}
          <div className="ml-auto flex items-center gap-3">
            <button
              type="button"
              onClick={compare.clear}
              className="font-mono text-[0.58rem] uppercase text-ink-400 transition-colors hover:text-ink-900"
            >
              Clear
            </button>
            <Link
              to="/compare"
              className="inline-flex items-center gap-1.5 bg-ink-950 px-3 py-2 font-mono text-[0.6rem] uppercase text-cream-50 transition-colors hover:bg-gold-600"
            >
              Compare
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
