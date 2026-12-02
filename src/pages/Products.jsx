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
            <Button to="/compare" variant="light" arrow>
              Compare machines
            </Button>
            <Button to="/contact?type=sales" variant="outline-light">Request guidance</Button>
          </>
        }
      />

      <div className="sticky top-[var(--header-height)] z-30 border-b border-dashed border-ink-900/25 bg-cream-50/95 backdrop-blur-md">
        <div className="shell py-3">
          <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setFamily('all')}
              aria-pressed={family === 'all'}
              className={cn(
                'shrink-0 border px-3 py-1.5 font-mono text-[0.62rem] uppercase transition-colors',
                family === 'all'
                  ? 'border-ink-950 bg-ink-950 text-cream-50'
                  : 'border-ink-900/20 text-ink-600 hover:border-ink-900/50 hover:text-ink-950',
              )}
            >
              All <span className="ml-1 text-[0.56rem] opacity-60">{allProducts.length}</span>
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
                    'shrink-0 border px-3 py-1.5 font-mono text-[0.62rem] uppercase transition-colors',
                    family === item.key
                      ? 'border-ink-950 bg-ink-950 text-cream-50'
                      : 'border-ink-900/20 text-ink-600 hover:border-ink-900/50 hover:text-ink-950',
                  )}
                >
                  {item.name} <span className="ml-1 text-[0.56rem] opacity-60">{count}</span>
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

      <section className="py-10 sm:py-14">
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-ink-900/25 pt-4">
            <p className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-500">
              <SlidersHorizontal aria-hidden="true" className="h-3.5 w-3.5 text-gold-600" strokeWidth={1.6} />
              <span className="text-ink-950">{filtered.length}</span>
              {filtered.length === 1 ? 'machine' : 'machines'}
              {activeFilters ? ` matching ${activeFilters} ${activeFilters === 1 ? 'filter' : 'filters'}` : ' in the range'}
            </p>
            {activeFilters ? (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500 transition-colors hover:text-ink-950"
              >
                <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.6} />
                Clear filters
              </button>
            ) : null}
          </div>

          {filtered.length ? (
            <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-8 border-t border-dashed border-ink-900/25 py-12 text-center">
              <h2 className="font-display text-[1.4rem] tracking-[-0.03em] text-ink-950">No machines match these filters</h2>
              <p className="mx-auto mt-3 max-w-md text-[0.85rem] leading-6 text-ink-600">
                The range is configured around specific duties. Clear the filters, or send your material and capacity
                target and we will identify the closest configuration.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3">
                <Button type="button" onClick={reset} variant="outline">
                  Clear filters
                </Button>
                <Button to="/contact?type=sales" arrow>
                  Ask an engineer
                </Button>
              </div>
            </div>
          )}

          <p className="mt-8 border-t border-dashed border-ink-900/20 pt-4 text-[0.7rem] leading-5 text-ink-400">
            Capacity figures marked * are indicative and vary with feed gradation, rock competence, setting and
            circuit design. Confirm the current data sheet before specifying. [verify before publishing]
          </p>

          {recentProducts.length ? (
            <div className="mt-12 border-t border-dashed border-ink-900/25 pt-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-[1.15rem] tracking-[-0.02em] text-ink-950">Recently viewed</h2>
                <button
                  type="button"
                  onClick={recent.clear}
                  className="font-mono text-[0.6rem] uppercase text-ink-400 transition-colors hover:text-ink-950"
                >
                  Clear history
                </button>
              </div>
              <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
                {recentProducts.map((product) => (
                  <Link
                    key={product.slug}
                    to={`/products/${product.slug}`}
                    className="group flex items-center gap-3 border-t border-dashed border-ink-900/20 py-3 transition-colors"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink-900/20">
                      <span className="font-mono text-[0.52rem] text-ink-500">{product.family.slice(0, 2).toUpperCase()}</span>
                    </span>
                    <span>
                      <span className="block text-[0.82rem] text-ink-950 transition-colors group-hover:text-gold-600">
                        {product.name}
                      </span>
                      <span className="mt-0.5 block font-mono text-[0.56rem] uppercase tracking-[0.02em] text-ink-400">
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
