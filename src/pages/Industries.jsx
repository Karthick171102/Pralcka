import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import CTASection from '../components/ui/CTASection'
import MachineArt from '../components/art/MachineArt'
import { industries } from '../data/industries'
import { getProduct } from '../data/products'
import { site } from '../data/site'
import { useSeo } from '../lib/useSeo'
import { itemListSchema } from '../lib/schema'

const crossCutting = [
  {
    title: 'Feed data decides the machine',
    body: 'Rock type, abrasiveness, lump size and fines content are reviewed before a model is proposed.',
  },
  {
    title: 'Mobility matched to the site plan',
    body: 'Track, wheeled or stationary — chosen against relocation frequency, power and permits.',
  },
  {
    title: 'Product mix drives the screen',
    body: 'The cuts your market buys determine deck configuration and screen area, not the other way round.',
  },
  {
    title: 'Support planned for the duty',
    body: 'Wear parts and maintenance intervals are agreed against operating hours and feed abrasiveness.',
  },
]

export default function Industries() {
  useSeo({
    title: 'Industries — Quarrying, Mining, C&D, Infrastructure, M-Sand | Pralcka',
    description:
      'Crushing, screening and washing equipment for quarries, mining, construction and demolition, infrastructure and manufactured sand production. Engineered by Pralcka.',
    path: '/industries',
    jsonLd: [
      itemListSchema({
        name: 'Industries served by Pralcka',
        items: industries.map((industry) => ({ name: industry.name, to: `/industries/${industry.slug}` })),
      }),
    ],
  })

  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Different industries. The same engineering discipline."
        intro="Quarry, mine, demolition site, infrastructure package or M-Sand plant — the material and the commercial pressure change, but the questions that decide performance do not."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Industries' }]}
        meta={[
          { label: 'Industries', value: String(industries.length).padStart(2, '0') },
          { label: 'Materials', value: 'Hard rock to C&D' },
          { label: 'Scope', value: 'Machine to plant' },
        ]}
        actions={
          <>
            <Button to="/contact?type=sales" arrow>
              Discuss your application
            </Button>
            <Button to="/solutions" variant="outline-light">
              Solutions by outcome
            </Button>
          </>
        }
      />

      <section className="bg-paper py-14 sm:py-16 lg:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Sectors"
            title="Where Pralcka equipment works."
            intro="Each sector page sets out the operating realities, the equipment usually involved and the questions to settle before specifying."
          />
          <div className="mt-10 space-y-5">
            {industries.map((industry, index) => {
              const equipment = industry.equipment.map(getProduct).filter(Boolean)
              return (
                <Reveal key={industry.slug} delay={index * 50}>
                  <article className="group grid overflow-hidden border border-ink-900/10 bg-white transition-all duration-300 hover:border-ink-900/25 hover:shadow-lift lg:grid-cols-12">
                    <Link
                      to={`/industries/${industry.slug}`}
                      className="relative min-h-[210px] overflow-hidden bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 lg:col-span-4"
                    >
                      <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-40" />
                      <MachineArt
                        variant={industry.art}
                        decorative
                        className="absolute inset-0 h-full w-full p-4 transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-4 top-4 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-amber-500">
                        {String(index + 1).padStart(2, '0')} / Sector
                      </span>
                    </Link>

                    <div className="flex flex-col p-6 lg:col-span-8 sm:p-7">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h2 className="font-display text-[1.35rem] font-semibold text-ink-900">
                            <Link to={`/industries/${industry.slug}`} className="transition-colors hover:text-amber-700">
                              {industry.name}
                            </Link>
                          </h2>
                          <p className="mt-1.5 max-w-2xl text-[0.86rem] leading-6 text-steel-600">{industry.short}</p>
                        </div>
                        <BadgeCount count={equipment.length} />
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {industry.materials.map((material) => (
                          <span
                            key={material}
                            className="border border-ink-900/10 bg-paper px-2 py-1 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-steel-600"
                          >
                            {material}
                          </span>
                        ))}
                      </div>

                      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                        {industry.benefits.slice(0, 4).map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2 text-[0.79rem] leading-6 text-ink-800">
                            <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-amber-600" strokeWidth={2.2} />
                            {benefit}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-ink-900/10 pt-4">
                        <span className="text-[0.72rem] text-steel-500">
                          {equipment.slice(0, 3).map((item) => item.name).join(' · ')}
                        </span>
                        <Link
                          to={`/industries/${industry.slug}`}
                          className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-ink-900 transition-colors hover:text-amber-700"
                        >
                          Explore this sector
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Common ground"
              title="Four questions that apply to every sector."
              intro="Industry labels help organise the website. They do not change the engineering review."
            />
            <Button to="/capabilities/rnd-engineering" variant="outline" className="mt-7" arrow>
              How our engineering works
            </Button>
          </div>
          <div className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2">
              {crossCutting.map((item, index) => (
                <div key={item.title} className="bg-paper p-6">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-amber-700">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-[1rem] font-semibold text-ink-900">{item.title}</h3>
                  <p className="mt-2 text-[0.81rem] leading-6 text-steel-600">{item.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-ink-900/10 bg-paper p-5">
              <p className="text-[0.82rem] text-steel-600">
                Not listed? If it is crushed, screened or washed, the same review applies.
              </p>
              <Link to="/contact?type=sales" className="link-arrow shrink-0 text-[0.82rem]">
                Ask about your application
                <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Tell us what your site produces."
        copy="Share the industry, material, capacity target and site constraints. We will identify the closest configuration and the data still needed."
        primary={{ label: 'Request a consultation', to: '/contact?type=sales' }}
        secondary={{ label: 'Call sales', href: site.phone.href }}
      />
    </>
  )
}

function BadgeCount({ count }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-ink-900/15 bg-paper px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel-600">
      {String(count).padStart(2, '0')} machines
    </span>
  )
}
