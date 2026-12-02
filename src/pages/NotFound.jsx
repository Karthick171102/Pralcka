import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import { allProducts } from '../data/products'
import { useSeo } from '../lib/useSeo'

const quickLinks = [
  { label: 'Solutions by outcome', to: '/solutions', description: 'Primary, secondary, sand, washing and turnkey circuits.' },
  { label: 'Product range', to: '/products', description: 'Fifteen machines across six families.' },
  { label: 'Industries', to: '/industries', description: 'Quarries, mining, C&D, infrastructure and M-Sand.' },
  { label: 'Talk to an engineer', to: '/contact?type=sales', description: 'Send your material, capacity and site details.' },
]

export default function NotFound() {
  useSeo({
    title: 'Page not found',
    description: 'The page you requested could not be found. Browse Pralcka solutions, products and capabilities.',
    path: '/404',
    robots: 'noindex,follow',
  })

  return (
    <>
      <PageHero
        eyebrow="404"
        title="That page has moved, or never existed."
        intro="The link may be out of date. Start from the product range, or tell us what you were looking for and we will point you to it."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Page not found' }]}
        size="compact"
        actions={
          <>
            <Button to="/products" variant="light" arrow>
              Browse products
            </Button>
            <Button to="/" variant="outline-light" icon={ArrowLeft}>
              Back to home
            </Button>
          </>
        }
      />

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          <p className="border-t border-dashed border-ink-900/25 pt-4 font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-500">
            [Where to go next]
          </p>
          <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {quickLinks.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                className="group flex items-start justify-between gap-5 border-t border-dashed border-ink-900/25 pt-4"
              >
                <div>
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.02em] text-ink-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-2 font-display text-[1.2rem] leading-tight tracking-[-0.025em] text-ink-950 transition-colors group-hover:text-gold-600">
                    {link.label}
                  </p>
                  <p className="mt-1.5 text-[0.82rem] leading-6 text-ink-600">{link.description}</p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-ink-300 transition-all duration-500 group-hover:translate-x-1 group-hover:text-gold-600"
                  strokeWidth={1.5}
                />
              </Link>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-dashed border-ink-900/25 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink-900/20 text-ink-700">
                <Compass aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-[0.9rem] text-ink-950">Looking for a specific machine?</p>
                <p className="mt-0.5 text-[0.8rem] leading-6 text-ink-500">
                  {allProducts.length} machines are listed in the catalogue, filterable by stage, mobility and capacity.
                </p>
              </div>
            </div>
            <Button to="/products" variant="outline" size="sm" className="shrink-0" arrow>
              Open the catalogue
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
