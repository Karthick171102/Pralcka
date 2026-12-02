import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import CTASection from '../components/ui/CTASection'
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
            <Button to="/contact?type=sales" variant="light" arrow>
              Discuss your application
            </Button>
            <Button to="/solutions" variant="outline-light">
              Solutions by outcome
            </Button>
          </>
        }
      />

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          <SectionHead
            index="01"
            eyebrow="Sectors"
            title="Where Pralcka equipment works."
            intro="Each sector page sets out the operating realities, the equipment usually involved and the questions to settle before specifying."
          />
          <div className="mt-12">
            {industries.map((industry, index) => {
              const equipment = industry.equipment.map(getProduct).filter(Boolean)
              return (
                <Reveal key={industry.slug} delay={index * 40}>
                  <article className="group grid gap-6 border-t border-dashed border-ink-900/25 py-8 lg:grid-cols-12">
                    <div className="lg:col-span-3">
                      <span className="font-display text-[3.6rem] leading-[0.8] tracking-[-0.05em] text-ink-200">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="mt-4 font-mono text-[0.58rem] uppercase tracking-[0.02em] text-ink-400">
                        Sector / {String(equipment.length).padStart(2, '0')} machines
                      </p>
                      <p className="mt-1 font-display text-[1.25rem] leading-tight tracking-[-0.025em] text-ink-950">
                        {industry.name}
                      </p>
                    </div>

                    <div className="flex flex-col lg:col-span-9">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h2 className="font-display text-[1.75rem] leading-[1.05] tracking-[-0.035em] text-ink-950">
                            <Link to={`/industries/${industry.slug}`} className="transition-colors group-hover:text-gold-600">
                              {industry.name}
                            </Link>
                          </h2>
                          <p className="mt-2 max-w-2xl text-[0.88rem] leading-6 text-ink-600">{industry.short}</p>
                        </div>
                        <BadgeCount count={equipment.length} />
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {industry.materials.map((material) => (
                          <span
                            key={material}
                            className="border border-ink-900/20 px-2 py-1 font-mono text-[0.56rem] uppercase tracking-[0.02em] text-ink-500"
                          >
                            {material}
                          </span>
                        ))}
                      </div>

                      <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                        {industry.benefits.slice(0, 4).map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2 text-[0.8rem] leading-6 text-ink-700">
                            <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-600" strokeWidth={2} />
                            {benefit}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-ink-900/20 pt-4">
                        <span className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-ink-400">
                          {equipment.slice(0, 3).map((item) => item.name).join(' · ')}
                        </span>
                        <Link
                          to={`/industries/${industry.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-950 transition-colors hover:text-gold-600"
                        >
                          Explore this sector
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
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

      <section className="section border-t border-dashed border-ink-900/25 bg-cream-100/40">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHead
              index="02"
              eyebrow="Common ground"
              title="Four questions that apply to every sector."
              intro="Industry labels help organise the website. They do not change the engineering review."
            />
            <Button to="/capabilities/rnd-engineering" variant="outline" className="mt-7" arrow>
              How our engineering works
            </Button>
          </div>
          <div className="lg:col-span-7">
            <div className="grid gap-x-10 sm:grid-cols-2">
              {crossCutting.map((item, index) => (
                <div key={item.title} className="border-t border-dashed border-ink-900/25 py-5">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-gold-700">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-display text-[1.08rem] leading-snug tracking-[-0.02em] text-ink-950">{item.title}</h3>
                  <p className="mt-2 text-[0.81rem] leading-6 text-ink-600">{item.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-ink-900/25 pt-4">
              <p className="text-[0.82rem] text-ink-500">
                Not listed? If it is crushed, screened or washed, the same review applies.
              </p>
              <Link
                to="/contact?type=sales"
                className="shrink-0 inline-flex items-center gap-2 border-b border-ink-900/30 pb-1 font-mono text-[0.62rem] uppercase text-ink-950 transition-colors hover:border-gold-500 hover:text-gold-600"
              >
                Ask about your application
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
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
    <span className="inline-flex items-center border border-ink-900/20 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.02em] text-ink-500">
      {String(count).padStart(2, '0')} machines
    </span>
  )
}
