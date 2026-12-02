import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Compass, Layers, Target } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import StepList from '../components/ui/StepList'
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
            <Button to="/contact?type=sales" variant="light" arrow>
              Discuss your requirement
            </Button>
            <Button to="/products" variant="outline-light">
              Browse the product range
            </Button>
          </>
        }
      />

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          <SectionHead
            index="01"
            eyebrow="Solution areas"
            title="Nine ways producers engage us."
            intro="Some start with a single machine. Others need a complete plant. Each solution page sets out the problem, the engineering approach and the equipment usually involved."
          />
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution, index) => (
              <Reveal key={solution.slug} delay={index * 40}>
                <article className="group flex h-full flex-col border-t border-dashed border-ink-900/25 pt-4">
                  <Link
                    to={`/solutions/${solution.slug}`}
                    className="media-frame relative aspect-[16/10] w-full bg-clay"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <div aria-hidden="true" className="absolute inset-0 bg-grid-light bg-grid opacity-30" />
                    <MachineArt
                      variant={solution.art}
                      decorative
                      className="absolute inset-0 h-full w-full p-5 sm:p-7"
                    />
                    <span className="absolute left-3 top-3 font-mono text-[0.58rem] uppercase text-ink-500">
                      [{String(index + 1).padStart(2, '0')}]
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col pt-5">
                    <div className="flex items-center justify-between gap-3 font-mono text-[0.58rem] uppercase text-ink-400">
                      <span>Solution</span>
                      <span>{String(solution.equipment.length).padStart(2, '0')} equipment options</span>
                    </div>
                    <h2 className="mt-3 font-display text-[1.55rem] leading-[1.05] tracking-[-0.03em] text-ink-950">
                      <Link
                        to={`/solutions/${solution.slug}`}
                        className="transition-colors group-hover:text-gold-600"
                      >
                        {solution.name}
                      </Link>
                    </h2>
                    <p className="mt-3 flex-1 text-[0.84rem] leading-6 text-ink-600">{solution.summary}</p>
                    <Link
                      to={`/solutions/${solution.slug}`}
                      className="mt-5 inline-flex items-center justify-between gap-3 border-t border-dashed border-ink-900/20 pt-3 font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-900 transition-colors hover:text-gold-600"
                    >
                      Explore solution
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-dashed border-ink-900/25 bg-cream-100/40">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHead
              index="02"
              eyebrow="How we work"
              title="A brief, a mass balance, then a machine."
              intro="The sequence matters. Fixing equipment before the process is understood is how bottlenecks get built into a new plant."
            />
            <div className="mt-8">
              {principles.map((principle) => {
                const Icon = principle.icon
                return (
                  <div
                    key={principle.title}
                    className="flex gap-4 border-t border-dashed border-ink-900/20 py-4"
                  >
                    <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" strokeWidth={1.5} />
                    <div>
                      <p className="font-display text-[1rem] leading-snug tracking-[-0.02em] text-ink-950">
                        {principle.title}
                      </p>
                      <p className="mt-1 text-[0.8rem] leading-6 text-ink-600">{principle.body}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-dashed border-ink-900/30 pt-5">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-500">
                [Engagement sequence]
              </p>
              <StepList steps={engagement} className="mt-5" />
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button to="/contact?type=sales" size="sm" arrow>
                  Send a project brief
                </Button>
                <Link
                  to="/capabilities/turnkey-plants"
                  className="inline-flex items-center gap-2 border-b border-ink-900/30 pb-1 font-mono text-[0.64rem] uppercase tracking-[0.02em] text-ink-950 transition-colors hover:border-gold-500 hover:text-gold-600"
                >
                  Turnkey plant capability
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              <div className="border-t border-dashed border-ink-900/25 pt-5">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400">
                  [Not sure where to start?]
                </p>
                <h3 className="mt-3 font-display text-[1.35rem] leading-tight tracking-[-0.03em] text-ink-950">
                  Use the solution finder.
                </h3>
                <p className="mt-2 text-[0.82rem] leading-6 text-ink-600">
                  Four questions on material, capacity, stage and mobility produce a starting
                  configuration and a structured brief.
                </p>
                <Button to="/#solution-finder" variant="outline" size="sm" className="mt-5" arrow>
                  Open the finder
                </Button>
              </div>
              <div className="border-t border-dashed border-ink-900/25 pt-5">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400">
                  [What we need from you]
                </p>
                <ul className="mt-3 space-y-2">
                  {[
                    'Material type and maximum feed size',
                    'Target capacity in TPH',
                    'Product sizes and tolerances',
                    'Site location, power and mobility',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.8rem] leading-6 text-ink-700">
                      <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-600" strokeWidth={2} />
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
