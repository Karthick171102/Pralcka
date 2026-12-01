import { Link } from 'react-router-dom'
import { ArrowRight, FileText } from 'lucide-react'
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
            <Button to="/contact?type=sales&request=drawings" arrow>
              Request current drawings
            </Button>
            <Button to="/products" variant="outline-light">
              Browse the product range
            </Button>
          </>
        }
      />

      <section className="bg-white py-10 sm:py-12">
        <div className="shell">
          <div className="flex flex-col gap-4 border-l-2 border-brand-500 bg-brand-50 p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6">
            <FileText aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" strokeWidth={1.7} />
            <div>
              <p className="font-display text-[0.95rem] font-semibold text-ink-900">
                Illustrative drawings — not for construction.
              </p>
              <p className="mt-1 max-w-3xl text-[0.82rem] leading-6 text-steel-600">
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
            className={familyIndex % 2 === 0 ? 'bg-paper py-14 sm:py-16' : 'bg-white py-14 sm:py-16'}
          >
            <div className="shell">
              <div className="flex flex-col gap-4 border-b border-ink-900/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-px w-7 bg-brand-500" />
                    <span className="eyebrow">{family.name}</span>
                  </div>
                  <h2 className="display-3 mt-3 text-ink-900">{family.outcome}</h2>
                </div>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-steel-500">
                  {String(products.length).padStart(2, '0')} drawings
                </span>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {products.map((product, index) => (
                  <figure
                    key={product.slug}
                    id={`diagram-${product.slug}`}
                    className="group scroll-mt-32 overflow-hidden border border-ink-900/10 bg-white"
                  >
                    <div className="relative overflow-hidden bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 p-3 sm:p-4">
                      <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-40" />
                      <MachineArt
                        variant={product.art}
                        annotate
                        className="relative w-full transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    </div>
                    <figcaption className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone="steel">{product.family}</Badge>
                          <Badge tone="outline">{product.mobility}</Badge>
                        </div>
                        <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-steel-400">
                          {String(index + 1).padStart(2, '0')} / Drawing
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-[1.2rem] font-semibold text-ink-900">{product.name}</h3>
                      <p className="mt-2 text-[0.83rem] leading-6 text-steel-600">{product.tagline}</p>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink-900/10 pt-4">
                        <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-steel-500">
                          {product.stages.join(' / ')}
                        </span>
                        <Link
                          to={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-ink-900 transition-colors hover:text-brand-700"
                        >
                          Specifications
                          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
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

      <section className="relative isolate overflow-hidden bg-ink-950 py-16 sm:py-20">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-40" />
        <div className="shell relative">
          <SectionHead
            tone="dark"
            eyebrow="Process diagrams"
            title="How the stages connect."
            intro="The same engineering logic applies from a single machine to a complete plant. These schematics show the typical sequence, not a fixed layout."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="border border-white/10 bg-white/[0.025] p-6">
              <p className="eyebrow-dark">Plant stages</p>
              <ProcessFlow steps={plantFlow} tone="dark" className="mt-8" />
            </div>
            <div className="border border-white/10 bg-white/[0.025] p-6">
              <p className="eyebrow-dark">Production flow</p>
              <ProcessFlow steps={productionFlow} tone="dark" className="mt-8" />
            </div>
          </div>
          <p className="mt-6 font-mono text-[0.58rem] uppercase leading-5 tracking-[0.1em] text-steel-500">
            Schematics are indicative. Final layout, mass balance and equipment selection follow the project data sheet.
          </p>
        </div>
      </section>

      <CTASection
        title="Need the controlled drawing for your project?"
        copy="Share the machine model, serial number or project reference. We will issue the current drawing or data sheet with the correct revision."
        primary={{ label: 'Request a drawing', to: '/contact?type=sales&request=drawings' }}
        secondary={{ label: 'Call sales', href: site.phone.href }}
      />
    </>
  )
}
