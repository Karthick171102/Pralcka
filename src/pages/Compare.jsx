import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Columns3, Plus, RotateCcw, Scale, X } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import { allProducts, getProduct } from '../data/products'
import { useCompare } from '../lib/stores'
import { useSeo } from '../lib/useSeo'
import { itemListSchema } from '../lib/schema'
import { cn } from '../lib/utils'

const baseRows = [
  { key: 'family', label: 'Family', get: (product) => product.family },
  { key: 'category', label: 'Machine type', get: (product) => product.category },
  { key: 'mobility', label: 'Mobility', get: (product) => product.mobility },
  { key: 'stages', label: 'Process stage', get: (product) => product.stages.join(' / ') },
]

function buildRows(products) {
  const specLabels = []
  products.forEach((product) => {
    product.specs?.forEach((spec) => {
      if (!specLabels.includes(spec.label)) specLabels.push(spec.label)
    })
  })

  return [
    ...baseRows.map((row) => ({
      key: row.key,
      label: row.label,
      values: products.map((product) => row.get(product)),
    })),
    ...specLabels.map((label) => ({
      key: `spec-${label}`,
      label,
      values: products.map((product) => product.specs?.find((spec) => spec.label === label)?.value || '—'),
    })),
  ]
}

export default function Compare() {
  const compare = useCompare()
  const [onlyDifferences, setOnlyDifferences] = useState(false)

  const products = compare.items.map(getProduct).filter(Boolean)
  const rows = useMemo(() => buildRows(products), [products])
  const differenceRows = rows.filter((row) => new Set(row.values).size > 1)
  const visibleRows = onlyDifferences ? differenceRows : rows
  const suggestions = allProducts
    .filter((product) => !compare.has(product.slug))
    .slice(0, 6)

  useSeo({
    title: 'Compare Crushers and Screens Side by Side | Pralcka',
    description:
      'Compare Pralcka machines side by side: family, mobility, process stage and technical specifications. Select up to three machines to compare.',
    path: '/compare',
    jsonLd: [
      itemListSchema({
        name: 'Pralcka machine comparison',
        items: products.map((product) => ({ name: product.name, to: `/products/${product.slug}` })),
      }),
    ],
  })

  return (
    <>
      <PageHero
        eyebrow="Compare"
        title="Put the shortlist side by side."
        intro="Select up to three machines to compare mobility, process stage and published specifications. Figures marked * are indicative and must be confirmed against the current data sheet."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Products', to: '/products' }, { name: 'Compare' }]}
        size="compact"
        meta={[
          { label: 'Selected', value: `${products.length} / 3` },
          { label: 'Specification rows', value: String(rows.length).padStart(2, '0') },
          { label: 'Difference rows', value: String(differenceRows.length).padStart(2, '0') },
        ]}
        actions={
          <>
            <Button to="/products" variant="light" arrow>
              Add from the catalogue
            </Button>
            {products.length ? (
              <Button type="button" variant="ghost-light" icon={RotateCcw} onClick={compare.clear}>
                Clear comparison
              </Button>
            ) : null}
          </>
        }
      />

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          {!products.length ? (
            <div className="border-t border-dashed border-ink-900/25 py-14 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center border border-ink-900/20 text-ink-600">
                <Scale aria-hidden="true" className="h-6 w-6" strokeWidth={1.4} />
              </span>
              <h2 className="mt-5 font-display text-[1.6rem] tracking-[-0.035em] text-ink-950">
                Nothing selected yet.
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-[0.88rem] leading-6 text-ink-600">
                Add machines from the product catalogue using the Compare button on any card. You can compare up to
                three at a time.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3">
                <Button to="/products" arrow>
                  Open the catalogue
                </Button>
                <Button to="/contact?type=sales" variant="outline">
                  Ask for guidance
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-4 border-t border-dashed border-ink-900/25 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-500">
                    Comparing <span className="text-ink-950">{products.length}</span>{' '}
                    {products.length === 1 ? 'machine' : 'machines'}
                  </p>
                  {products.length < 3 ? (
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-ink-400">
                      Add {3 - products.length} more for the full comparison
                    </span>
                  ) : (
                    <Badge tone="pending" dot>
                      Comparison full
                    </Badge>
                  )}
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2.5 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-600">
                  <input
                    type="checkbox"
                    checked={onlyDifferences}
                    onChange={(event) => setOnlyDifferences(event.target.checked)}
                    className="h-4 w-4 rounded-none border-ink-900/40 accent-ink-950"
                  />
                  Show differences only
                  <span className="text-ink-400">({differenceRows.length})</span>
                </label>
              </div>

              <div className="mt-6 overflow-x-auto border-t border-dashed border-ink-900/25">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <caption className="sr-only">
                    Comparison of {products.map((product) => product.name).join(', ')}
                  </caption>
                  <thead>
                    <tr className="border-b border-dashed border-ink-900/25">
                      <th
                        scope="col"
                        className="w-[190px] py-4 pr-4 align-bottom font-mono text-[0.58rem] uppercase tracking-[0.02em] text-ink-400"
                      >
                        Specification
                      </th>
                      {products.map((product) => (
                        <th key={product.slug} scope="col" className="min-w-[190px] border-l border-dashed border-ink-900/20 px-4 py-4 align-top">
                          <div className="flex items-center justify-between gap-2 border-b border-dashed border-ink-900/20 pb-2">
                            <span className="font-mono text-[0.55rem] uppercase tracking-[0.02em] text-gold-700">
                              {product.family}
                            </span>
                            <button
                              type="button"
                              onClick={() => compare.remove(product.slug)}
                              aria-label={`Remove ${product.name} from comparison`}
                              className="flex h-6 w-6 items-center justify-center border border-ink-900/20 text-ink-500 transition-colors hover:border-ink-900/50 hover:text-ink-950"
                            >
                              <X aria-hidden="true" className="h-3 w-3" strokeWidth={2} />
                            </button>
                          </div>
                          <p className="mt-3 font-display text-[1.05rem] leading-snug tracking-[-0.02em] text-ink-950">
                            <Link to={`/products/${product.slug}`} className="transition-colors hover:text-gold-600">
                              {product.name}
                            </Link>
                          </p>
                          <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.02em] text-ink-400">
                            {product.mobility}
                          </p>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((row) => (
                      <tr key={row.key} className="border-b border-dashed border-ink-900/20">
                        <th
                          scope="row"
                          className="py-3 pr-4 align-top font-mono text-[0.6rem] uppercase leading-5 tracking-[0.02em] text-ink-500"
                        >
                          {row.label}
                        </th>
                        {row.values.map((value, valueIndex) => {
                          const different = new Set(row.values).size > 1
                          return (
                            <td
                              key={`${row.key}-${products[valueIndex]?.slug}`}
                              className={cn(
                                'border-l border-dashed border-ink-900/15 px-4 py-3 align-top text-[0.86rem] text-ink-800',
                                different && onlyDifferences && 'text-ink-950',
                              )}
                            >
                              {value}
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {onlyDifferences && !visibleRows.length ? (
                <p className="mt-4 border-t border-dashed border-ink-900/20 pt-4 text-[0.82rem] text-ink-500">
                  No differences to show. The selected machines share the same published values, or there are fewer
                  than two machines selected.
                </p>
              ) : null}

              <div className="mt-6 flex flex-col gap-4 border-t border-dashed border-ink-900/25 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xl text-[0.72rem] leading-5 text-ink-400">
                  Specifications are indicative and vary with feed gradation, rock competence, setting and circuit
                  design. [verify before publishing]
                </p>
                <Button to="/contact?type=sales" size="sm" arrow className="shrink-0">
                  Discuss the shortlist
                </Button>
              </div>
            </>
          )}

          {suggestions.length ? (
            <div className="mt-14">
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-ink-900/25 pt-4">
                <div className="flex items-center gap-2.5">
                  <Columns3 aria-hidden="true" className="h-4 w-4 text-gold-600" strokeWidth={1.5} />
                  <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-600">
                    {products.length ? 'Add another machine' : 'Popular starting points'}
                  </h2>
                </div>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-950 transition-colors hover:text-gold-600"
                >
                  Full catalogue
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
              <div className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                {suggestions.map((product) => (
                  <div
                    key={product.slug}
                    className="flex items-center justify-between gap-3 border-t border-dashed border-ink-900/20 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[0.86rem] text-ink-950">{product.name}</p>
                      <p className="mt-0.5 font-mono text-[0.54rem] uppercase tracking-[0.02em] text-ink-400">
                        {product.family} · {product.mobility}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => compare.toggle(product.slug)}
                      disabled={compare.isFull}
                      className={cn(
                        'inline-flex shrink-0 items-center gap-1 border px-2.5 py-1.5 font-mono text-[0.58rem] uppercase transition-colors',
                        compare.isFull
                          ? 'cursor-not-allowed border-ink-900/10 text-ink-300'
                          : 'border-ink-900/25 text-ink-800 hover:border-ink-950 hover:bg-ink-950 hover:text-cream-50',
                      )}
                    >
                      {compare.isFull ? <Check className="h-3 w-3" strokeWidth={2} /> : <Plus className="h-3 w-3" strokeWidth={2} />}
                      {compare.isFull ? 'Full' : 'Add'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section border-t border-dashed border-ink-900/25 bg-cream-100/40">
        <div className="shell flex flex-col gap-6 border-t border-dashed border-ink-900/25 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">
              [Need a decision, not a table?]
            </p>
            <h2 className="display-3 mt-4 max-w-[20ch] text-ink-950">
              Send the shortlist with your feed data.
            </h2>
            <p className="mt-2 max-w-xl text-[0.86rem] leading-6 text-ink-600">
              We will tell you which configuration fits the application — and where the published figures are not the
              deciding factor.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Button to="/contact?type=sales" arrow>
              Request guidance
            </Button>
            <Button to="/products" variant="outline">
              Back to products
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
