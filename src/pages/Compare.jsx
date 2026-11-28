import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Columns3, Plus, RotateCcw, Scale, X } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import MachineArt from '../components/art/MachineArt'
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
            <Button to="/products" variant="outline-light" arrow>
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

      <section className="bg-paper py-12 sm:py-14">
        <div className="shell">
          {!products.length ? (
            <div className="border border-dashed border-ink-900/20 bg-white p-8 text-center sm:p-12">
              <span className="mx-auto flex h-12 w-12 items-center justify-center border border-ink-900/15 text-amber-700">
                <Scale aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h2 className="mt-5 font-display text-[1.4rem] font-semibold text-ink-900">Nothing selected yet.</h2>
              <p className="mx-auto mt-2 max-w-lg text-[0.88rem] leading-6 text-steel-600">
                Add machines from the product catalogue using the Compare button on any card. You can compare up to
                three at a time.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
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
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-[0.82rem] text-steel-600">
                    Comparing <span className="font-medium text-ink-900">{products.length}</span>{' '}
                    {products.length === 1 ? 'machine' : 'machines'}
                  </p>
                  {products.length < 3 ? (
                    <span className="text-[0.76rem] text-steel-500">
                      Add {3 - products.length} more to see the full comparison.
                    </span>
                  ) : (
                    <Badge tone="pending" dot>
                      Comparison full
                    </Badge>
                  )}
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-[0.8rem] text-ink-800">
                  <input
                    type="checkbox"
                    checked={onlyDifferences}
                    onChange={(event) => setOnlyDifferences(event.target.checked)}
                    className="h-4 w-4 rounded-sm border-ink-900/30 text-amber-600 focus:ring-amber-500"
                  />
                  Show differences only
                  <span className="font-mono text-[0.6rem] text-steel-500">({differenceRows.length})</span>
                </label>
              </div>

              <div className="mt-5 overflow-x-auto border border-ink-900/10 bg-white">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <caption className="sr-only">
                    Comparison of {products.map((product) => product.name).join(', ')}
                  </caption>
                  <thead>
                    <tr className="border-b border-ink-900/10 bg-paper">
                      <th scope="col" className="w-[190px] px-4 py-4 align-bottom text-[0.7rem] font-medium uppercase tracking-[0.1em] text-steel-500">
                        Specification
                      </th>
                      {products.map((product) => (
                        <th key={product.slug} scope="col" className="min-w-[190px] border-l border-ink-900/10 px-4 py-4 align-top">
                          <div className="relative h-[86px] overflow-hidden bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950">
                            <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-30" />
                            <MachineArt variant={product.art} decorative className="absolute inset-0 h-full w-full p-1" />
                            <button
                              type="button"
                              onClick={() => compare.remove(product.slug)}
                              aria-label={`Remove ${product.name} from comparison`}
                              className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-ink-950/80 text-steel-300 hover:bg-ink-950 hover:text-white"
                            >
                              <X aria-hidden="true" className="h-3 w-3" strokeWidth={2.2} />
                            </button>
                          </div>
                          <p className="mt-3 font-display text-[0.98rem] font-semibold leading-snug text-ink-900">
                            <Link to={`/products/${product.slug}`} className="hover:text-amber-700">
                              {product.name}
                            </Link>
                          </p>
                          <p className="mt-1 text-[0.7rem] text-steel-500">{product.family}</p>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((row, index) => (
                      <tr
                        key={row.key}
                        className={cn(
                          'border-b border-ink-900/10 last:border-b-0',
                          index % 2 === 0 ? 'bg-white' : 'bg-steel-50/60',
                        )}
                      >
                        <th scope="row" className="px-4 py-3 align-top text-[0.78rem] font-medium text-steel-600">
                          {row.label}
                        </th>
                        {row.values.map((value, valueIndex) => {
                          const different = new Set(row.values).size > 1
                          return (
                            <td
                              key={`${row.key}-${products[valueIndex]?.slug}`}
                              className={cn(
                                'border-l border-ink-900/10 px-4 py-3 align-top text-[0.82rem] text-ink-900',
                                different && onlyDifferences && 'font-medium',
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
                <p className="mt-4 border border-ink-900/10 bg-white p-4 text-[0.82rem] text-steel-600">
                  No differences to show. The selected machines share the same published values, or there are fewer
                  than two machines selected.
                </p>
              ) : null}

              <div className="mt-4 flex flex-col gap-3 border border-ink-900/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[0.74rem] leading-5 text-steel-500">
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
            <div className="mt-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Columns3 aria-hidden="true" className="h-4 w-4 text-amber-700" strokeWidth={1.8} />
                  <h2 className="font-display text-[1.05rem] font-semibold text-ink-900">
                    {products.length ? 'Add another machine' : 'Popular starting points'}
                  </h2>
                </div>
                <Link to="/products" className="link-arrow text-[0.8rem]">
                  Full catalogue
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                </Link>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {suggestions.map((product) => (
                  <div
                    key={product.slug}
                    className="flex items-center justify-between gap-3 border border-ink-900/10 bg-white p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[0.82rem] font-medium text-ink-900">{product.name}</p>
                      <p className="mt-0.5 font-mono text-[0.54rem] uppercase tracking-[0.1em] text-steel-500">
                        {product.family} · {product.mobility}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => compare.toggle(product.slug)}
                      disabled={compare.isFull}
                      className={cn(
                        'inline-flex shrink-0 items-center gap-1 border px-2.5 py-1.5 text-[0.68rem] font-medium transition-colors',
                        compare.isFull
                          ? 'cursor-not-allowed border-ink-900/10 text-steel-400'
                          : 'border-ink-900/20 text-ink-900 hover:border-ink-900 hover:bg-ink-900 hover:text-white',
                      )}
                    >
                      {compare.isFull ? <Check className="h-3 w-3" strokeWidth={2.2} /> : <Plus className="h-3 w-3" strokeWidth={2.2} />}
                      {compare.isFull ? 'Full' : 'Add'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="border-t border-ink-900/10 bg-white py-12 sm:py-14">
        <div className="shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="tech-label">Need a decision, not a table?</p>
            <h2 className="mt-2 font-display text-[1.25rem] font-semibold text-ink-900">
              Send the shortlist with your feed data.
            </h2>
            <p className="mt-1.5 max-w-xl text-[0.84rem] leading-6 text-steel-600">
              We will tell you which configuration fits the application — and where the published figures are not the
              deciding factor.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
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
