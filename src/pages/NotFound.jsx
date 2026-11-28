import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Compass, Search } from 'lucide-react'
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
            <Button to="/products" arrow>
              Browse products
            </Button>
            <Button to="/" variant="outline-light" icon={ArrowLeft}>
              Back to home
            </Button>
          </>
        }
      />

      <section className="bg-paper py-14 sm:py-16">
        <div className="shell">
          <div className="grid gap-4 sm:grid-cols-2">
            {quickLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="group flex items-start justify-between gap-5 border border-ink-900/10 bg-white p-5 transition-colors hover:border-ink-900/30 sm:p-6"
              >
                <div>
                  <p className="font-display text-[1.05rem] font-semibold text-ink-900 group-hover:text-amber-700">
                    {link.label}
                  </p>
                  <p className="mt-1.5 text-[0.82rem] leading-6 text-steel-600">{link.description}</p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-steel-400 transition-transform group-hover:translate-x-1 group-hover:text-amber-700"
                  strokeWidth={1.8}
                />
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 border border-ink-900/10 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink-900/15 text-amber-700">
                <Search aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <div>
                <p className="text-[0.9rem] font-medium text-ink-900">Looking for a specific machine?</p>
                <p className="mt-0.5 text-[0.8rem] leading-6 text-steel-600">
                  {allProducts.length} machines are listed in the catalogue, filterable by stage, mobility and capacity.
                </p>
              </div>
            </div>
            <Button to="/products" variant="outline" size="sm" icon={Compass} className="shrink-0">
              Open the catalogue
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
