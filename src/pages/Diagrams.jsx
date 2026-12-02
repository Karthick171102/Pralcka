import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import SectionHead from '../components/ui/SectionHead'
import ProcessFlow from '../components/ui/ProcessFlow'
import CTASection from '../components/ui/CTASection'
import MachineArt from '../components/art/MachineArt'
import { families, getProductsByFamily } from '../data/products'
import { site } from '../data/site'
import { useSeo } from '../lib/useSeo'
import { breadcrumbSchema, itemListSchema } from '../lib/schema'

const plantFlow = [
  { title: 'Feed', detail: 'Run-of-mine material is metered into the circuit.' },
  { title: 'Primary', detail: 'First reduction to a conveyable size.' },
  { title: 'Secondary', detail: 'Screened feed is reduced to the target range.' },
  { title: 'Screen', detail: 'Product cuts are separated and oversize returned.' },
  { title: 'Stockpile', detail: 'Saleable products are conveyed to stockpiles.' },
]

const productionFlow = [
  { title: 'Design', detail: 'Application data, drawings and layout released to production.' },
  { title: 'Fabricate', detail: 'Plate and structural fabrication checked against the drawing.' },
  { title: 'Machine', detail: 'CNC machining of housings, shafts and mating faces.' },
  { title: 'Assemble', detail: 'Sub-assembly and final assembly with clearance records.' },
  { title: 'Test and dispatch', detail: 'Run-in checks, documentation and preservation.' },
]

export default function Diagrams() {
  useSeo({
    title: 'Machine Diagrams — Technical Library | Pralcka',
    description:
      'Illustrative Pralcka machine diagrams for jaw, cone and VSI crushers, screens, washers and feeders, consolidated in one technical library.',
    path: '/diagrams',
    jsonLd: [
      breadcrumbSchema([
        { name: 'Home', to: '/' },
        { name: 'Machine diagrams', to: '/diagrams' },
      ]),
      itemListSchema({
        name: 'Pralcka machine diagrams',
        items: families.flatMap((family) =>
          getProductsByFamily(family.key).map((product) => ({
            name: product.name,
            to: `/diagrams#diagram-${product.slug}`,
          })),
        ),
      }),
    ],
  })

  return (
    <>
      <PageHero
        eyebrow="Technical library"
        title="Machine diagrams, in one place."
        intro="Schematic views of the Pralcka range. Product, solution and industry pages now stay focused on the application and the specification; use this library when you need the drawing."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Machine diagrams' }]}
        meta={[
          { label: 'Drawings', value: '15' },
          { label: 'Families', value: '06' },
          { label: 'Status', value: 'Illustrative' },
        ]}
        actions={
          <>
            <Button to="/contact?type=sales&request=drawings" variant="light" arrow>
              Request current drawings
            </Button>
            <Button to="/products" variant="outline-light">
              Browse the product range
            </Button>
          </>
        }
      />

      <section className="border-t border-dashed border-ink-900/25">
        <div className="shell py-10 sm:py-12">
          <div className="flex flex-col gap-4 border-l border-gold-500 pl-5 sm:flex-row sm:items-start sm:gap-5">
            <FileText aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" strokeWidth={1.5} />
            <div>
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.02em] text-ink-500">
                [Illustrative drawings — not for construction.]
              </p>
              <p className="mt-2 max-w-3xl text-[0.84rem] leading-6 text-ink-600">
                General arrangement, dimensions, transport envelope and wear-part details must come from the current
                Pralcka data sheet or project drawing. Figures marked * require engineering sign-off.
              </p>
            </div>
          </div>
        </div>
      </section>

      {families.map((family, familyIndex) => {
        const products = getProductsByFamily(family.key)
        return (
          <section
            key={family.key}
            className={
              familyIndex % 2 === 0
                ? 'section border-t border-dashed border-ink-900/25'
                : 'section border-t border-dashed border-ink-900/25 bg-cream-100/40'
            }
          >
            <div className="shell">
              <SectionHead
                index={String(familyIndex + 1).padStart(2, '0')}
                eyebrow={family.name}
                title={family.outcome}
                action={
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400">
                    {String(products.length).padStart(2, '0')} drawings
                  </span>
                }
              />

              <div className="mt-10 grid gap-x-8 gap-y-12 lg:grid-cols-2">
                {products.map((product, index) => (
                  <figure key={product.slug} id={`diagram-${product.slug}`} className="group scroll-mt-32">
                    <div className="media-frame aspect-[16/10] bg-ink-950">
                      <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-30" />
                      <MachineArt
                        variant={product.art}
                        annotate
                        className="absolute inset-0 h-full w-full p-4 transition-transform duration-500 group-hover:scale-[1.015] sm:p-6"
                      />
                      <span className="absolute left-4 top-4 font-mono text-[0.55rem] uppercase tracking-[0.02em] text-cream-200/50">
                        [FIG. {String(index + 1).padStart(2, '0')}]
                      </span>
                    </div>
                    <figcaption className="border-t border-dashed border-ink-900/25 pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone="steel">{product.family}</Badge>
                          <Badge tone="outline">{product.mobility}</Badge>
                        </div>
                        <span className="font-mono text-[0.55rem] uppercase tracking-[0.02em] text-ink-400">
                          {String(index + 1).padStart(2, '0')} / Drawing
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-[1.35rem] leading-tight tracking-[-0.03em] text-ink-950">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-[0.84rem] leading-6 text-ink-600">{product.tagline}</p>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-ink-900/20 pt-3">
                        <span className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-ink-400">
                          {product.stages.join(' / ')}
                        </span>
                        <Link
                          to={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-950 transition-colors hover:text-gold-600"
                        >
                          Specifications
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </Link>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )
      })}

      <section className="relative isolate overflow-hidden border-t border-dashed border-cream-50/20 bg-ink-950 text-cream-50">
        <div className="shell py-16 sm:py-20">
          <SectionHead
            tone="dark"
            index="07"
            eyebrow="Process diagrams"
            title="How the stages connect."
            intro="The same engineering logic applies from a single machine to a complete plant. These schematics show the typical sequence, not a fixed layout."
          />
          <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            <div className="border-t border-dashed border-cream-50/20 pt-5">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-cream-200/50">
                [Plant stages]
              </p>
              <ProcessFlow steps={plantFlow} tone="dark" className="mt-8" />
            </div>
            <div className="border-t border-dashed border-cream-50/20 pt-5">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-cream-200/50">
                [Production flow]
              </p>
              <ProcessFlow steps={productionFlow} tone="dark" className="mt-8" />
            </div>
          </div>
          <p className="mt-8 border-t border-dashed border-cream-50/20 pt-4 font-mono text-[0.58rem] uppercase leading-5 tracking-[0.02em] text-cream-200/40">
            Schematics are indicative. Final layout, mass balance and equipment selection follow the project data sheet.
          </p>
        </div>
      </section>

      <div className="shell flex justify-end py-6">
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500 transition-colors hover:text-ink-950"
        >
          Back to product range
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
      </div>

      <CTASection
        title="Need the controlled drawing for your project?"
        copy="Share the machine model, serial number or project reference. We will issue the current drawing or data sheet with the correct revision."
        primary={{ label: 'Request a drawing', to: '/contact?type=sales&request=drawings' }}
        secondary={{ label: 'Call sales', href: site.phone.href }}
      />
    </>
  )
}
