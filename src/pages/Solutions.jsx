import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Compass, Layers, Target } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import ProcessFlow from '../components/ui/ProcessFlow'
import CTASection from '../components/ui/CTASection'
import MachineArt from '../components/art/MachineArt'
import { solutions } from '../data/solutions'
import { site } from '../data/site'
import { useSeo } from '../lib/useSeo'
import { itemListSchema } from '../lib/schema'

const engagement = [
  {
    title: 'Brief',
    detail: 'Material, feed size, target product, capacity and site constraints. A feed sample or existing flow sheet helps.',
  },
  {
    title: 'Engineer',
    detail: 'Mass balance, stage selection and equipment sizing — with the interfaces between stages treated as design.',
  },
  {
    title: 'Configure',
    detail: 'Mobility class, screen area, conveyor heights and maintenance access agreed against the layout.',
  },
  {
    title: 'Build',
    detail: 'In-house fabrication, machining, assembly and stage-wise inspection before dispatch.',
  },
  {
    title: 'Prove',
    detail: 'Installation, load testing and tuning against the agreed operating targets, followed by operator handover.',
  },
]

const principles = [
  {
    icon: Compass,
    title: 'Application before catalogue',
    body: 'The feed and the target product decide the machine. We do not start from a model number and work backwards.',
  },
  {
    icon: Layers,
    title: 'The circuit is the unit',
    body: 'A crusher is only as good as the screen, feeder and conveyor around it. We size the interfaces together.',
  },
  {
    icon: Target,
    title: 'Measured against output',
    body: 'Commissioning is judged on tonnage, grading and uptime — not on the machine running without load.',
  },
]

export default function Solutions() {
  useSeo({
    title: 'Crushing Solutions by Outcome — Plants and Circuits | Pralcka',
    description:
      'Nine crushing, screening, sand and washing solutions engineered around the outcome: primary reduction, aggregate production, M-Sand, fines recovery, mobile plants and turnkey delivery.',
    path: '/solutions',
    jsonLd: [
      itemListSchema({
        name: 'Pralcka crushing solutions',
        items: solutions.map((solution) => ({ name: solution.name, to: `/solutions/${solution.slug}` })),
      }),
    ],
  })

  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Start with the outcome. We will engineer the circuit."
        intro="Primary reduction, aggregate production, manufactured sand, washing, screening, mobile plants or a complete turnkey plant. Each solution begins with the material and the product you need to sell."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Solutions' }]}
        meta={[
          { label: 'Solution areas', value: String(solutions.length).padStart(2, '0') },
          { label: 'Mobility classes', value: '03' },
          { label: 'Delivery', value: 'Machine to turnkey' },
        ]}
        actions={
          <>
            <Button to="/contact?type=sales" arrow>
              Discuss your requirement
            </Button>
            <Button to="/products" variant="outline-light">
              Browse the product range
            </Button>
          </>
        }
      />

      <section className="bg-paper py-14 sm:py-16 lg:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Solution areas"
            title="Nine ways producers engage us."
            intro="Some start with a single machine. Others need a complete plant. Each solution page sets out the problem, the engineering approach and the equipment usually involved."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution, index) => (
              <Reveal key={solution.slug} delay={index * 50}>
                <article className="group flex h-full flex-col overflow-hidden border border-ink-900/10 bg-white transition-all duration-300 hover:border-ink-900/25 hover:shadow-lift">
                  <Link
                    to={`/solutions/${solution.slug}`}
                    className="relative block h-[178px] overflow-hidden bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950"
                  >
                    <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-40" />
                    <MachineArt
                      variant={solution.art}
                      decorative
                      className="absolute inset-0 h-full w-full p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-amber-500">
                      {String(index + 1).padStart(2, '0')} / Solution
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h2 className="font-display text-[1.18rem] font-semibold leading-snug text-ink-900">
                      <Link to={`/solutions/${solution.slug}`} className="transition-colors hover:text-amber-700">
                        {solution.name}
                      </Link>
                    </h2>
                    <p className="mt-2 flex-1 text-[0.83rem] leading-6 text-steel-600">{solution.summary}</p>
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink-900/10 pt-4">
                      <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-steel-500">
                        {solution.equipment.length} equipment options
                      </span>
                      <Link
                        to={`/solutions/${solution.slug}`}
                        className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-ink-900 transition-colors hover:text-amber-700"
                      >
                        Explore
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow="How we work"
              title="A brief, a mass balance, then a machine."
              intro="The sequence matters. Fixing equipment before the process is understood is how bottlenecks get built into a new plant."
            />
            <div className="mt-7 space-y-5">
              {principles.map((principle) => {
                const Icon = principle.icon
                return (
                  <div key={principle.title} className="flex gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-ink-900/15 bg-paper text-amber-700">
                      <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.7} />
                    </span>
                    <div>
                      <p className="font-display text-[0.94rem] font-semibold text-ink-900">{principle.title}</p>
                      <p className="mt-1 text-[0.8rem] leading-6 text-steel-600">{principle.body}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="border border-ink-900/10 bg-paper p-6 sm:p-8">
              <p className="tech-label">Engagement sequence</p>
              <ProcessFlow steps={engagement} className="mt-6" />
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ink-900/10 pt-5">
                <Button to="/contact?type=sales" size="sm" arrow>
                  Send a project brief
                </Button>
                <Link to="/capabilities/turnkey-plants" className="link-arrow text-[0.82rem]">
                  Turnkey plant capability
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                </Link>
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="border border-ink-900/10 bg-white p-6">
                <p className="tech-label">Not sure where to start?</p>
                <h3 className="mt-2 font-display text-[1.05rem] font-semibold text-ink-900">
                  Use the solution finder.
                </h3>
                <p className="mt-2 text-[0.82rem] leading-6 text-steel-600">
                  Four questions on material, capacity, stage and mobility produce a starting configuration and a
                  structured brief.
                </p>
                <Button to="/#solution-finder" variant="outline" size="sm" className="mt-4" arrow>
                  Open the finder
                </Button>
              </div>
              <div className="border border-ink-900/10 bg-ink-950 p-6 text-white">
                <p className="tech-label text-steel-500">What we need from you</p>
                <ul className="mt-3 space-y-2">
                  {[
                    'Material type and maximum feed size',
                    'Target capacity in TPH',
                    'Product sizes and tolerances',
                    'Site location, power and mobility',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[0.8rem] leading-6 text-steel-300">
                      <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-amber-500" strokeWidth={2.2} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Tell us what the plant needs to produce."
        copy="Share the feed, the product mix and the site constraints. We will respond with a starting circuit and the questions that still need answering."
        primary={{ label: 'Request a consultation', to: '/contact?type=sales' }}
        secondary={{ label: 'Call sales', href: site.phone.href }}
      />
    </>
  )
}
