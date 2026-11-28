import { getProduct } from '../../data/products'
import ProductCard from './ProductCard'
import SectionHead from '../ui/SectionHead'
import Button from '../ui/Button'

export default function RelatedProducts({ slugs = [], title = 'Related equipment', intro, tone = 'light' }) {
  const products = slugs.map(getProduct).filter(Boolean)
  if (!products.length) return null

  return (
    <section className={tone === 'dark' ? 'bg-ink-950 py-16' : 'bg-paper py-16 sm:py-20'}>
      <div className="shell">
        <SectionHead
          eyebrow="Build the circuit"
          title={title}
          intro={intro}
          tone={tone}
          action={
            <Button to="/products" variant={tone === 'dark' ? 'outline-light' : 'outline'} arrow>
              All products
            </Button>
          }
        />
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
