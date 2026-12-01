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
            <Button to={`/contact?type=sales&interest=${industry.slug}`} size="lg" arrow>
              Discuss this application
            </Button>
            <Button to="/industries" variant="outline-light" size="lg">
              All industries
            </Button>
          </>
        }
        aside={
          <div className="corner-frame border border-white/10 bg-white/[0.025] p-5">
            <p className="eyebrow-dark">Sector file</p>
            <dl className="mt-4 grid grid-cols-2 gap-4 border-b border-white/10 pb-5">
              <div>
                <dt className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-steel-500">Typical feed</dt>
                <dd className="mt-1 font-display text-[0.92rem] font-medium leading-snug text-white">{industry.materials[0]}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-steel-500">Output</dt>
                <dd className="mt-1 font-display text-[0.92rem] font-medium leading-snug text-white">Saleable product</dd>
              </div>
            </dl>
            <p className="mt-4 text-[0.72rem] leading-5 text-steel-500">
              Equipment selection follows feed data, target grading and site conditions.
            </p>
            <Link
              to="/diagrams"
              className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-brand-400 transition-colors hover:text-brand-300"
            >
              Technical diagram library
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
            </Link>
          </div>
        }
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-7 bg-brand-500" />
              <span className="eyebrow">Operating reality</span>
            </div>
            <h2 className="display-3 mt-4 text-ink-900">What makes this sector demanding.</h2>
            <p className="prose-p mt-4">{industry.short}</p>
            <div className="mt-7 border border-ink-900/10 bg-paper">
              <div className="flex items-center gap-2.5 border-b border-ink-900/10 px-5 py-3.5">
                <AlertCircle aria-hidden="true" className="h-4 w-4 text-brand-700" strokeWidth={1.8} />
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-steel-600">
                  Common failure points
                </p>
              </div>
              <ul className="divide-y divide-ink-900/10">
                {industry.challenges.map((item) => (
                  <li key={item} className="flex items-start gap-3 px-5 py-3.5 text-[0.84rem] leading-6 text-ink-800">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-ink-900/10 bg-paper p-6">
              <p className="tech-label">Materials handled</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {industry.materials.map((material) => (
                  <span
                    key={material}
                    className="border border-ink-900/15 bg-white px-2.5 py-1.5 text-[0.76rem] text-ink-800"
                  >
                    {material}
                  </span>
                ))}
              </div>
              <div className="mt-6 border-t border-ink-900/10 pt-5">
                <p className="tech-label">What this page covers</p>
                <ul className="mt-3 space-y-2.5">
                  {industry.benefits.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.82rem] leading-6 text-ink-800">
                      <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-600" strokeWidth={2.2} />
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

      <section className="bg-paper py-14 sm:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Equipment"
            title="Machines that fit this sector."
            intro="A starting set, not a fixed package. Final selection follows the feed data and the plant layout."
            action={
              <Button to="/products" variant="outline" arrow>
                Full range
              </Button>
            }
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {equipment.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-clay py-14 sm:py-16">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-light bg-grid opacity-30" />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHead
              eyebrow="How we approach it"
              title="The sector changes the constraint, not the method."
              intro="We review the material, the product specification, the site logistics and the maintenance plan before proposing equipment."
            />
            <div className="mt-6 space-y-4">
              {[
                { title: 'Feed characterisation', body: 'Rock type, abrasiveness, lump size, fines and moisture.' },
                { title: 'Product specification', body: 'Fractions, tolerances and the shape the market pays for.' },
                { title: 'Site logistics', body: 'Mobility, power, haul distance, permits and stockpile space.' },
                { title: 'Ownership plan', body: 'Wear parts, inspection intervals and service access.' },
              ].map((item, index) => (
                <div key={item.title} className="flex gap-3.5 border-b border-ink-900/10 pb-4 last:border-0 last:pb-0">
                  <span className="font-mono text-[0.62rem] text-brand-700">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-display text-[0.92rem] font-semibold text-ink-900">{item.title}</p>
                    <p className="mt-0.5 text-[0.8rem] leading-6 text-steel-600">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            {project ? (
              <div className="border border-ink-900/10 bg-ink-950 p-6 text-white sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-brand-400">
                    Reference profile
                  </p>
                  <Badge tone="pending" dot>
                    {project.status}
                  </Badge>
                </div>
                <h3 className="mt-3 font-display text-[1.3rem] font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-[0.84rem] leading-6 text-steel-400">{project.scope}</p>
                <dl className="mt-5 space-y-3 border-t border-white/10 pt-4">
                  {project.outcomes.map((outcome) => (
                    <div key={outcome.label} className="flex items-start justify-between gap-4 text-[0.8rem]">
                      <dt className="text-steel-500">{outcome.label}</dt>
                      <dd className="text-right font-medium text-steel-200">{outcome.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[0.7rem] leading-5 text-steel-500">{project.note}</p>
                <Link
                  to={`/projects#${project.id}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-brand-400 hover:text-brand-300"
                >
                  View installation profiles
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
                </Link>
              </div>
            ) : (
              <div className="border border-dashed border-ink-900/20 bg-white/60 p-6">
                <Layers aria-hidden="true" className="h-5 w-5 text-brand-700" strokeWidth={1.7} />
                <h3 className="mt-3 font-display text-[1.1rem] font-semibold text-ink-900">
                  Reference profile pending approval.
                </h3>
                <p className="mt-2 text-[0.82rem] leading-6 text-steel-600">
                  We publish installation records only with written customer approval and verified outcome data.
                </p>
                <Link to="/projects" className="link-arrow mt-4 text-[0.82rem]">
                  Browse installation profiles
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="shell">
          <SectionHead eyebrow="Other sectors" title="Related industries." />
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={`/industries/${item.slug}`}
                className="group border border-ink-900/10 bg-paper p-5 transition-colors hover:border-ink-900/30 hover:bg-white"
              >
                <p className="font-display text-[0.98rem] font-semibold text-ink-900 group-hover:text-brand-700">
                  {item.name}
                </p>
                <p className="mt-1.5 text-[0.78rem] leading-6 text-steel-600">{item.short}</p>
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
