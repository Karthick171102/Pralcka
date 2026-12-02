import { Link, useParams } from 'react-router-dom'
import { AlertCircle, ArrowRight, Check, Layers } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import SectionHead from '../components/ui/SectionHead'
import CTASection from '../components/ui/CTASection'
import ProductCard from '../components/cards/ProductCard'
import NotFound from './NotFound'
import { getIndustry, industries } from '../data/industries'
import { getProduct } from '../data/products'
import { getProject } from '../data/projects'
import { site } from '../data/site'
import { useSeo } from '../lib/useSeo'
import { breadcrumbSchema } from '../lib/schema'

export default function IndustryDetail() {
  const { slug } = useParams()
  const industry = getIndustry(slug)
  const equipment = industry ? industry.equipment.map(getProduct).filter(Boolean) : []
  const project = industry?.caseStudy ? getProject(industry.caseStudy) : null
  const others = industries.filter((item) => item.slug !== slug).slice(0, 4)

  useSeo({
    title: industry?.seo?.title || 'Industry not found',
    description: industry?.seo?.description || 'The requested industry page could not be found.',
    path: `/industries/${slug}`,
    jsonLd: industry
      ? [
          breadcrumbSchema([
            { name: 'Home', to: '/' },
            { name: 'Industries', to: '/industries' },
            { name: industry.name, to: `/industries/${industry.slug}` },
          ]),
        ]
      : [],
  })

  if (!industry) return <NotFound />

  return (
    <>
      <PageHero
        eyebrow="Industry"
        title={industry.name}
        intro={industry.intro}
        breadcrumbs={[
          { name: 'Home', to: '/' },
          { name: 'Industries', to: '/industries' },
          { name: industry.name },
        ]}
        meta={[
          { label: 'Materials', value: String(industry.materials.length).padStart(2, '0') },
          { label: 'Equipment options', value: String(equipment.length).padStart(2, '0') },
          { label: 'Scope', value: 'Machine to plant' },
        ]}
        actions={
          <>
            <Button to={`/contact?type=sales&interest=${industry.slug}`} variant="light" size="lg" arrow>
              Discuss this application
            </Button>
            <Button to="/industries" variant="outline-light" size="lg">
              All industries
            </Button>
          </>
        }
      />

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.02em] text-ink-500">
              [01 — Operating reality]
            </p>
            <h2 className="display-3 mt-6 max-w-[20ch] text-ink-950">What makes this sector demanding.</h2>
            <p className="prose-p mt-5">{industry.short}</p>
            <div className="mt-8 border-t border-dashed border-ink-900/30 pt-5">
              <div className="flex items-center gap-2.5">
                <AlertCircle aria-hidden="true" className="h-4 w-4 text-gold-600" strokeWidth={1.5} />
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">
                  [Common failure points]
                </p>
              </div>
              <ul className="mt-3">
                {industry.challenges.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-b border-dashed border-ink-900/20 py-3 text-[0.84rem] leading-6 text-ink-700">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 bg-gold-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border-t border-dashed border-ink-900/30 pt-5">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">[Materials handled]</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {industry.materials.map((material) => (
                  <span
                    key={material}
                    className="border border-ink-900/20 px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-600"
                  >
                    {material}
                  </span>
                ))}
              </div>
              <div className="mt-6 border-t border-dashed border-ink-900/20 pt-5">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">[What this page covers]</p>
                <ul className="mt-3">
                  {industry.benefits.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 border-b border-dashed border-ink-900/20 py-2.5 text-[0.82rem] leading-6 text-ink-700">
                      <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-600" strokeWidth={2} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Button to={`/contact?type=sales&interest=${industry.slug}`} className="mt-5" fullWidth arrow>
                Send your requirement
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="section border-t border-dashed border-ink-900/25 bg-cream-100/40">
        <div className="shell">
          <SectionHead
            index="02"
            eyebrow="Equipment"
            title="Machines that fit this sector."
            intro="A starting set, not a fixed package. Final selection follows the feed data and the plant layout."
            action={
              <Button to="/products" variant="outline" arrow>
                Full range
              </Button>
            }
          />
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {equipment.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHead
              index="03"
              eyebrow="How we approach it"
              title="The sector changes the constraint, not the method."
              intro="We review the material, the product specification, the site logistics and the maintenance plan before proposing equipment."
            />
            <div className="mt-8">
              {[
                { title: 'Feed characterisation', body: 'Rock type, abrasiveness, lump size, fines and moisture.' },
                { title: 'Product specification', body: 'Fractions, tolerances and the shape the market pays for.' },
                { title: 'Site logistics', body: 'Mobility, power, haul distance, permits and stockpile space.' },
                { title: 'Ownership plan', body: 'Wear parts, inspection intervals and service access.' },
              ].map((item, index) => (
                <div key={item.title} className="flex gap-4 border-t border-dashed border-ink-900/20 py-4">
                  <span className="font-mono text-[0.6rem] text-gold-700">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-display text-[0.98rem] leading-snug tracking-[-0.02em] text-ink-950">{item.title}</p>
                    <p className="mt-0.5 text-[0.8rem] leading-6 text-ink-600">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            {project ? (
              <div className="border-t border-dashed border-ink-900/30 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">
                    [Reference profile]
                  </p>
                  <Badge tone="pending" dot>
                    {project.status}
                  </Badge>
                </div>
                <h3 className="mt-3 font-display text-[1.4rem] leading-tight tracking-[-0.03em] text-ink-950">{project.title}</h3>
                <p className="mt-2 text-[0.84rem] leading-6 text-ink-600">{project.scope}</p>
                <dl className="mt-5 border-t border-dashed border-ink-900/20 pt-4">
                  {project.outcomes.map((outcome) => (
                    <div key={outcome.label} className="flex items-start justify-between gap-4 border-b border-dashed border-ink-900/15 py-2.5 text-[0.8rem]">
                      <dt className="text-ink-400">{outcome.label}</dt>
                      <dd className="text-right text-ink-800">{outcome.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[0.72rem] leading-5 text-ink-400">{project.note}</p>
                <Link
                  to={`/projects#${project.id}`}
                  className="mt-5 inline-flex items-center gap-1.5 border-b border-ink-900/30 pb-1 font-mono text-[0.62rem] uppercase text-ink-950 transition-colors hover:border-gold-500 hover:text-gold-600"
                >
                  View installation profiles
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            ) : (
              <div className="border-t border-dashed border-ink-900/30 pt-5">
                <Layers aria-hidden="true" className="h-5 w-5 text-gold-600" strokeWidth={1.4} />
                <h3 className="mt-3 font-display text-[1.2rem] tracking-[-0.02em] text-ink-950">
                  Reference profile pending approval.
                </h3>
                <p className="mt-2 text-[0.82rem] leading-6 text-ink-600">
                  We publish installation records only with written customer approval and verified outcome data.
                </p>
                <Link
                  to="/projects"
                  className="mt-4 inline-flex items-center gap-1.5 border-b border-ink-900/30 pb-1 font-mono text-[0.62rem] uppercase text-ink-950 transition-colors hover:border-gold-500 hover:text-gold-600"
                >
                  Browse installation profiles
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          <SectionHead eyebrow="Other sectors" title="Related industries." />
          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={`/industries/${item.slug}`}
                className="group border-t border-dashed border-ink-900/25 pt-4 transition-colors"
              >
                <p className="font-display text-[1.05rem] leading-tight tracking-[-0.02em] text-ink-950 transition-colors group-hover:text-gold-600">
                  {item.name}
                </p>
                <p className="mt-1.5 text-[0.78rem] leading-6 text-ink-600">{item.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={`Configure equipment for ${industry.name.toLowerCase()}.`}
        copy="Send the material, feed size, target product and site constraints. We will confirm the closest configuration and the data still needed."
        primary={{ label: 'Request a consultation', to: `/contact?type=sales&interest=${industry.slug}` }}
        secondary={{ label: 'Call sales', href: site.phone.href }}
      />
    </>
  )
}
