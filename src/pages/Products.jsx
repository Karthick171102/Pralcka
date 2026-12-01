import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import ProductCard from '../components/cards/ProductCard'
import CompareTray from '../components/sections/CompareTray'
import { allProducts, families, filterMobility, filterStages } from '../data/products'
import { getProduct } from '../data/products'
import { useRecentlyViewed } from '../lib/stores'
import { useSeo } from '../lib/useSeo'
import { itemListSchema } from '../lib/schema'
import { capacityRange } from '../lib/finder'
import { cn } from '../lib/utils'

const capacityBands = [
  { value: 'all', label: 'Any capacity', min: 0, max: 10000 },
  { value: '0-100', label: 'Up to 100 TPH', min: 0, max: 100 },
  { value: '100-250', label: '100–250 TPH', min: 100, max: 250 },
  { value: '250-500', label: '250–500 TPH', min: 250, max: 500 },
  { value: '500-plus', label: '500+ TPH', min: 500, max: 10000 },
]

const sortOptions = [
  { value: 'family', label: 'Family order' },
  { value: 'capacity-asc', label: 'Capacity: low to high' },
  { value: 'capacity-desc', label: 'Capacity: high to low' },
  { value: 'name', label: 'Name A–Z' },
]

export default function Products() {
  const [params, setParams] = useSearchParams()
  const family = params.get('family') || 'all'
  const [search, setSearch] = useState('')
  const [stage, setStage] = useState('all')
  const [mobility, setMobility] = useState('all')
  const [band, setBand] = useState('all')
  const [sort, setSort] = useState('family')
  const recent = useRecentlyViewed()

  const setFamily = (value) => {
    const next = new URLSearchParams(params)
    if (value === 'all') next.delete('family')
    else next.set('family', value)
    setParams(next, { replace: true })
  }

  const reset = () => {
    setSearch('')
    setStage('all')
    setMobility('all')
    setBand('all')
    setSort('family')
    setFamily('all')
  }

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    const selectedBand = capacityBands.find((item) => item.value === band) || capacityBands[0]

    const list = allProducts.filter((product) => {
      if (family !== 'all' && product.familyKey !== family) return false
      if (stage !== 'all' && !product.stages.includes(stage)) return false
      if (mobility !== 'all' && product.mobility !== mobility) return false
      if (band !== 'all') {
        const range = capacityRange(product)
        if (range.max === 0) return false
        const overlaps = range.max >= selectedBand.min && range.min <= selectedBand.max
        if (!overlaps) return false
      }
      if (query) {
        const haystack = [product.name, product.family, product.category, product.tagline, ...(product.bestFor || [])]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(query)) return false
      }
      return true
    })

    const familyOrder = families.map((item) => item.key)
    return [...list].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'capacity-asc') return capacityRange(a).max - capacityRange(b).max
      if (sort === 'capacity-desc') return capacityRange(b).max - capacityRange(a).max
      return familyOrder.indexOf(a.familyKey) - familyOrder.indexOf(b.familyKey) || a.name.localeCompare(b.name)
    })
  }, [family, stage, mobility, band, search, sort])

  const activeFilters = [
    family !== 'all',
    stage !== 'all',
    mobility !== 'all',
    band !== 'all',
    Boolean(search.trim()),
  ].filter(Boolean).length

  const recentProducts = recent.items.map(getProduct).filter(Boolean).slice(0, 4)

  useSeo({
    title: 'Products — Crushers, Screens, Washers and Feeders | Pralcka',
    description:
      'Explore Pralcka track-mounted, wheeled and stationary crushers, sand washing systems, vibrating screens and feeders. Filter by stage, mobility and capacity.',
    path: '/products',
    jsonLd: [
      itemListSchema({
        name: 'Pralcka product range',
        items: allProducts.map((product) => ({ name: product.name, to: `/products/${product.slug}` })),
      }),
    ],
  })

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Machines built around the application."
        intro="Track, wheeled and stationary equipment for primary, secondary, tertiary, screening, washing and feeding duty. Filter the range by the way your site actually works."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Products' }]}
        meta={[
          { label: 'Product families', value: '06' },
          { label: 'Machine lines', value: String(allProducts.length).padStart(2, '0') },
          { label: 'Mobility classes', value: '03' },
        ]}
        actions={
          <>
            <Button to="/compare" variant="outline-light" arrow>
              Compare machines
            </Button>
            <Button to="/contact?type=sales">Request guidance</Button>
          </>
        }
      />

      <div className="sticky top-[72px] z-30 border-b border-ink-900/10 bg-paper/95 backdrop-blur-md">
        <div className="shell py-3">
          <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setFamily('all')}
              aria-pressed={family === 'all'}
              className={cn(
                'shrink-0 border px-3 py-1.5 text-[0.76rem] font-medium transition-colors',
                family === 'all'
                  ? 'border-ink-900 bg-ink-900 text-white'
                  : 'border-ink-900/15 bg-white text-steel-600 hover:border-ink-900/40',
              )}
            >
              All <span className="ml-1 font-mono text-[0.6rem] opacity-60">{allProducts.length}</span>
            </button>
            {families.map((item) => {
              const count = allProducts.filter((product) => product.familyKey === item.key).length
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFamily(item.key)}
                  aria-pressed={family === item.key}
                  className={cn(
                    'shrink-0 border px-3 py-1.5 text-[0.76rem] font-medium transition-colors',
                    family === item.key
                      ? 'border-ink-900 bg-ink-900 text-white'
                      : 'border-ink-900/15 bg-white text-steel-600 hover:border-ink-900/40',
                  )}
                >
                  {item.name} <span className="ml-1 font-mono text-[0.6rem] opacity-60">{count}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
            <div className="relative lg:col-span-4">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" strokeWidth={1.8} />
              <label htmlFor="product-search" className="sr-only">
                Search products
              </label>
              <input
                id="product-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by machine, family or application"
                className="field-base py-2.5 pl-9 text-[0.82rem]"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 sm:col-span-2 lg:col-span-8 lg:grid-cols-4">
              <div>
                <label htmlFor="filter-stage" className="sr-only">
                  Filter by stage
                </label>
                <select
                  id="filter-stage"
                  value={stage}
                  onChange={(event) => setStage(event.target.value)}
                  className="field-base select-chevron py-2.5 text-[0.8rem]"
                >
                  <option value="all">All stages</option>
                  {filterStages.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="filter-mobility" className="sr-only">
                  Filter by mobility
                </label>
                <select
                  id="filter-mobility"
                  value={mobility}
                  onChange={(event) => setMobility(event.target.value)}
                  className="field-base select-chevron py-2.5 text-[0.8rem]"
                >
                  <option value="all">All mobility</option>
                  {filterMobility.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="filter-capacity" className="sr-only">
                  Filter by capacity
                </label>
                <select
                  id="filter-capacity"
                  value={band}
                  onChange={(event) => setBand(event.target.value)}
                  className="field-base select-chevron py-2.5 text-[0.8rem]"
                >
                  {capacityBands.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="filter-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="filter-sort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="field-base select-chevron py-2.5 text-[0.8rem]"
                >
                  {sortOptions.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-paper py-10 sm:py-14">
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-[0.8rem] text-steel-600">
              <SlidersHorizontal aria-hidden="true" className="h-3.5 w-3.5 text-brand-700" strokeWidth={1.8} />
              <span className="font-medium text-ink-900">{filtered.length}</span>
              {filtered.length === 1 ? 'machine' : 'machines'}
              {activeFilters ? ` matching ${activeFilters} ${activeFilters === 1 ? 'filter' : 'filters'}` : ' in the range'}
            </p>
            {activeFilters ? (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 text-[0.76rem] font-medium text-steel-600 hover:text-ink-900"
              >
                <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
                Clear filters
              </button>
            ) : null}
          </div>

          {filtered.length ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-6 border border-dashed border-ink-900/20 bg-white p-10 text-center">
              <h2 className="font-display text-[1.2rem] font-semibold text-ink-900">No machines match these filters</h2>
              <p className="mx-auto mt-2 max-w-md text-[0.85rem] leading-6 text-steel-600">
                The range is configured around specific duties. Clear the filters, or send your material and capacity
                target and we will identify the closest configuration.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Button type="button" onClick={reset} variant="outline">
                  Clear filters
                </Button>
                <Button to="/contact?type=sales" arrow>
                  Ask an engineer
                </Button>
              </div>
            </div>
          )}

          <p className="mt-6 text-[0.7rem] leading-5 text-steel-500">
            Capacity figures marked * are indicative and vary with feed gradation, rock competence, setting and
            circuit design. Confirm the current data sheet before specifying. [verify before publishing]
          </p>

          {recentProducts.length ? (
            <div className="mt-12 border-t border-ink-900/10 pt-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-[1.1rem] font-semibold text-ink-900">Recently viewed</h2>
                <button
                  type="button"
                  onClick={recent.clear}
                  className="text-[0.74rem] text-steel-500 hover:text-ink-900"
                >
                  Clear history
                </button>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {recentProducts.map((product) => (
                  <Link
                    key={product.slug}
                    to={`/products/${product.slug}`}
                    className="group flex items-center gap-3 border border-ink-900/10 bg-white p-3 transition-colors hover:border-ink-900/30"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink-950">
                      <span className="font-mono text-[0.55rem] text-brand-500">{product.family.slice(0, 2).toUpperCase()}</span>
                    </span>
                    <span>
                      <span className="block text-[0.8rem] font-medium text-ink-900 group-hover:text-brand-700">
                        {product.name}
                      </span>
                      <span className="mt-0.5 block font-mono text-[0.56rem] uppercase tracking-[0.1em] text-steel-500">
                        {product.mobility}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <CompareTray />
    </>
  )
}
