import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  Check,
  Compass,
  Factory,
  MapPin,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import CTASection from '../components/ui/CTASection'
import { allProducts } from '../data/products'
import { solutions } from '../data/solutions'
import { industries } from '../data/industries'
import { capabilities } from '../data/capabilities'
import { site } from '../data/site'
import { useSeo } from '../lib/useSeo'
import { breadcrumbSchema, organizationSchema } from '../lib/schema'

const timeline = [
  {
    year: '1985',
    title: 'Engineering roots in Madurai',
    body: 'The family manufacturing heritage begins in Madurai. The original activity, premises and product scope are to be confirmed from company records before publication. [verify]',
    note: 'Heritage date',
  },
  {
    year: '1995',
    title: 'Fabrication and machining capability develops',
    body: 'The workshop expands its fabrication and machining base. Specific milestones, investments and dates require documentary confirmation. [verify]',
    note: 'Expansion',
  },
  {
    year: '2009',
    title: 'Pralcka Machinery Manufacturing Pvt. Ltd. is incorporated',
    body: 'Pralcka is established as a machinery manufacturing company, bringing crusher design, fabrication and assembly under one organisation.',
    note: 'Incorporation',
  },
  {
    year: '2017',
    title: 'Product range and manufacturing footprint grow',
    body: 'The range extends across track, wheeled and stationary equipment, washing and screening. Facility and product milestones are to be confirmed against company records. [verify]',
    note: 'Range expansion',
  },
]

const principles = [
  {
    icon: Compass,
    title: 'Application first',
    body: 'Feed data and target product come before a model number. The machine follows the process, not the other way round.',
  },
  {
    icon: Factory,
    title: 'Manufacture, don’t assemble',
    body: 'Fabrication, machining and assembly are kept in one production flow so engineering intent survives into the finished unit.',
  },
  {
    icon: ShieldCheck,
    title: 'Document the work',
    body: 'Inspection at defined stages, with records that follow the machine and support parts identification later.',
  },
  {
    icon: Wrench,
    title: 'Support the installed base',
    body: 'Wear parts, critical spares and field service are part of the product, not an afterthought to the sale.',
  },
]

export default function About() {
  useSeo({
    title: 'About Pralcka — Crushing Equipment Manufactured in Madurai',
    description:
      'Pralcka Machinery Manufacturing Pvt. Ltd. engineers and manufactures crushers, screens, washers and feeders in Madurai, India. Manufacturing heritage since 1985; incorporated in 2009.',
    path: '/about',
    jsonLd: [
      breadcrumbSchema([
        { name: 'Home', to: '/' },
        { name: 'About', to: '/about' },
      ]),
      organizationSchema(),
    ],
  })

  return (
    <>
      <PageHero
        eyebrow="About Pralcka"
        title="Built in Madurai. Engineered for the plant floor."
        intro="Pralcka designs and manufactures crushing, screening, washing and feeding equipment — and takes responsibility for how those machines perform together as a plant."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'About' }]}
        meta={[
          { label: 'Heritage', value: 'Since 1985' },
          { label: 'Incorporated', value: '2009' },
          { label: 'Works', value: 'Madurai, India' },
        ]}
        actions={
          <>
            <Button to="/capabilities" arrow>
              Our capabilities
            </Button>
            <Button to="/contact?type=sales" variant="outline-light">
              Talk to us
            </Button>
          </>
        }
        aside={
          <div className="corner-frame border border-white/10 bg-white/[0.025] p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel-300">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-brand-500" strokeWidth={1.8} />
                Works &amp; head office
              </span>
              <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel-600">
                Est. 1985
              </span>
            </div>
            <p className="mt-7 font-display text-[1.5rem] font-semibold leading-snug text-white">
              Melamathur, Madurai
            </p>
            <p className="mt-1 text-[0.84rem] text-steel-400">Tamil Nadu, India</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
              <div>
                <dt className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-steel-500">Incorporated</dt>
                <dd className="mt-1 font-display text-[0.95rem] font-medium text-white">2009</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-steel-500">Focus</dt>
                <dd className="mt-1 font-display text-[0.95rem] font-medium text-white">Crushing &amp; screening</dd>
              </div>
            </dl>
            <Link
              to="/diagrams"
              className="mt-6 inline-flex items-center gap-1.5 border-t border-white/10 pt-4 text-[0.78rem] font-medium text-brand-400 transition-colors hover:text-brand-300"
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
              <span className="eyebrow">Who we are</span>
            </div>
            <h2 className="display-3 mt-4 text-ink-900">A machinery manufacturer, not a trading house.</h2>
            <p className="prose-p mt-4">
              Pralcka Machinery Manufacturing Pvt. Ltd. operates from Melamathur, Madurai, where fabrication,
              machining, assembly and inspection are brought together in one production flow. The company was
              incorporated in 2009, building on a manufacturing heritage that dates to 1985.
            </p>
            <p className="prose-p mt-4">
              The product range covers track-mounted, wheeled and stationary crushers, vibrating screens, sand washing
              and classification systems, and feeders. Beyond individual machines, Pralcka engineers complete
              crushing and screening plants — process design, equipment selection, layout, installation and
              commissioning.
            </p>
            <p className="prose-p mt-4">
              The commercial argument for in-house manufacturing is simple: a design change, a tolerance problem or a
              supply delay can be resolved by the same team that owns the drawing. That is the capability the website
              is built to explain.
            </p>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-ink-900/10 bg-paper p-6">
              <p className="tech-label">At a glance</p>
              <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-5">
                {[
                  { label: 'Machine lines', value: allProducts.length },
                  { label: 'Product families', value: '06' },
                  { label: 'Solution areas', value: solutions.length },
                  { label: 'Industries served', value: industries.length },
                  { label: 'Capability areas', value: capabilities.length },
                  { label: 'Manufacturing', value: 'In-house' },
                ].map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-steel-500">
                      {item.label}
                    </dt>
                    <dd className="mt-1 font-display text-[1.35rem] font-semibold text-ink-900">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 border-t border-ink-900/10 pt-5">
                <p className="flex items-start gap-2 text-[0.78rem] leading-6 text-steel-600">
                  <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" strokeWidth={1.8} />
                  <span>
                    {site.address.line1}
                    <br />
                    {site.address.line2}, {site.address.country}
                  </span>
                </p>
                <p className="mt-2 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-steel-500">
                  Full address and PIN to be verified. [verify]
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink-950 py-14 sm:py-16 lg:py-20">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-40" />
        <div aria-hidden="true" className="absolute inset-0 bg-hero-glow opacity-60" />
        <div className="shell relative">
          <SectionHead
            tone="dark"
            eyebrow="Milestones"
            title="Four dates that explain the company."
            intro="Only verified milestones belong on a public timeline. Entries marked [verify] need documentary confirmation before launch."
          />
          <div className="mt-10 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((item, index) => (
              <Reveal key={item.year} delay={index * 60}>
                <div className="flex h-full flex-col bg-ink-950 p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-brand-400">
                      <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
                      {item.year}
                    </span>
                    <span className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-steel-600">
                      {item.note}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[1.05rem] font-semibold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.8rem] leading-6 text-steel-400">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="How we work"
            title="Four principles that survive a busy shop floor."
            intro="These are operating commitments rather than brand values. Each one shows up in how a machine is specified, built or supported."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => {
              const Icon = principle.icon
              return (
                <div key={principle.title} className="border border-ink-900/10 bg-white p-5 sm:p-6">
                  <span className="flex h-9 w-9 items-center justify-center border border-ink-900/15 text-brand-700">
                    <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-4 font-display text-[1rem] font-semibold text-ink-900">{principle.title}</h3>
                  <p className="mt-2 text-[0.81rem] leading-6 text-steel-600">{principle.body}</p>
                </div>
              )
            })}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            <div className="border border-ink-900/10 bg-white p-6 lg:col-span-7">
              <p className="tech-label">What we make</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {[
                  'Track-mounted jaw, cone and VSI plants',
                  'Wheeled electric-drive crushing plants',
                  'Stationary jaw, cone and VSI crushers',
                  'Vibrating screens and feeders',
                  'Sand washing, classification and dewatering',
                  'Complete crushing and screening plants',
                ].map((item) => (
                  <p key={item} className="flex items-start gap-2 text-[0.82rem] leading-6 text-ink-800">
                    <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-600" strokeWidth={2.2} />
                    {item}
                  </p>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3 border-t border-ink-900/10 pt-5">
                <Button to="/products" size="sm" variant="outline" arrow>
                  Product range
                </Button>
                <Button to="/solutions" size="sm" variant="ghost">
                  Solutions by outcome
                </Button>
              </div>
            </div>
            <div className="border border-ink-900/10 bg-ink-950 p-6 text-white lg:col-span-5">
              <p className="tech-label text-steel-500">Visit the works</p>
              <h3 className="mt-2 font-display text-[1.1rem] font-semibold text-white">
                See the fabrication and assembly bays.
              </h3>
              <p className="mt-2 text-[0.82rem] leading-6 text-steel-400">
                Factory visits can be arranged for serious buyers, consultants and dealers. Ask for a conversation
                about the scope of your order before scheduling travel.
              </p>
              <Button to="/contact?type=sales&request=factory-visit" className="mt-5" size="sm" arrow>
                Request a factory visit
              </Button>
              <p className="mt-4 font-mono text-[0.55rem] uppercase leading-5 tracking-[0.1em] text-steel-600">
                Visit availability and schedule to be confirmed. [verify]
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Explore further"
            title="The company is the capability."
            action={
              <Button to="/capabilities" variant="outline" arrow>
                All capabilities
              </Button>
            }
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              {
                title: 'Manufacturing facilities',
                to: '/capabilities/manufacturing-facilities',
                body: 'Fabrication, CNC machining, assembly and testing in one production flow.',
              },
              {
                title: 'Quality assurance',
                to: '/capabilities/quality-assurance',
                body: 'Inspection at the stages that matter, with records that follow the machine.',
              },
              {
                title: 'Service and maintenance',
                to: '/capabilities/service-maintenance',
                body: 'Planned maintenance, breakdown support and machine health reviews.',
              },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group border border-ink-900/10 bg-paper p-5 transition-colors hover:border-ink-900/30 hover:bg-white"
              >
                <p className="font-display text-[1rem] font-semibold text-ink-900 group-hover:text-brand-700">
                  {item.title}
                </p>
                <p className="mt-1.5 text-[0.8rem] leading-6 text-steel-600">{item.body}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.76rem] font-medium text-ink-900">
                  Read capability
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Work with the team that builds the machine."
        copy="Whether you are specifying a single crusher or a complete plant, start with the material and the output. We will take it from there."
        primary={{ label: 'Request a consultation', to: '/contact?type=sales' }}
        secondary={{ label: 'Call sales', href: site.phone.href }}
      />
    </>
  )
}
