import { getProduct } from '../../data/products'
import ProductCard from './ProductCard'
import SectionHead from '../ui/SectionHead'
import Button from '../ui/Button'

export default function RelatedProducts({ slugs = [], title = 'Related equipment', intro, tone = 'light', index }) {
  const products = slugs.map(getProduct).filter(Boolean)
  if (!products.length) return null

  return (
    <section
      className={
        tone === 'dark'
          ? 'border-t border-dashed border-cream-50/20 bg-ink-950 py-16 sm:py-20'
          : 'section border-t border-dashed border-ink-900/25'
      }
    >
      <div className="shell">
        <SectionHead
          index={index}
          eyebrow="Build the circuit"
          title={title}
          intro={intro}
          tone={tone}
          action={
            <Button to="/products" variant={tone === 'dark' ? 'light' : 'outline'} arrow>
              All products
            </Button>
          }
        />
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
