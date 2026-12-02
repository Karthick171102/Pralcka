import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  DraftingCompass,
  Factory,
  Handshake,
  HardHat,
  Layers,
  PackageSearch,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import StepList from '../components/ui/StepList'
import CTASection from '../components/ui/CTASection'
import { capabilities } from '../data/capabilities'
import { site } from '../data/site'
import { useSeo } from '../lib/useSeo'
import { itemListSchema } from '../lib/schema'

const iconMap = {
  Factory,
  DraftingCompass,
  ShieldCheck,
  Layers,
  HardHat,
  PackageSearch,
  Wrench,
  Handshake,
}

const productionFlow = [
  { title: 'Design', detail: 'Application data, drawings and plant layout released to production.' },
  { title: 'Fabricate', detail: 'Plate and structural fabrication, checked against the drawing.' },
  { title: 'Machine', detail: 'CNC machining of bearing housings, shafts and mating faces.' },
  { title: 'Assemble', detail: 'Sub-assembly and final assembly with clearance and torque records.' },
  { title: 'Test and dispatch', detail: 'Run-in checks, documentation and preservation before shipment.' },
]

export default function Capabilities() {
  useSeo({
    title: 'Capabilities — Manufacturing, Engineering, Service and Support | Pralcka',
    description:
      'Pralcka capabilities: in-house fabrication and CNC machining, application engineering, quality assurance, turnkey plants, installation, spare parts, service and dealer support.',
    path: '/capabilities',
    jsonLd: [
      itemListSchema({
        name: 'Pralcka capabilities',
        items: capabilities.map((capability) => ({
          name: capability.name,
          to: `/capabilities/${capability.slug}`,
        })),
      }),
    ],
  })

  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="The capability behind the machine."
        intro="Fabrication, machining, assembly, quality, engineering, installation and after-sales support. Keeping them under one team is what makes an engineered promise deliverable."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Capabilities' }]}
        meta={[
          { label: 'Capability areas', value: String(capabilities.length).padStart(2, '0') },
          { label: 'Manufacturing', value: 'In-house' },
          { label: 'Support', value: 'Parts and service' },
        ]}
        actions={
          <>
            <Button to="/contact?type=sales" variant="light" arrow>
              Talk to our team
            </Button>
            <Button to="/about" variant="outline-light">
              About Pralcka
            </Button>
          </>
        }
      />

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          <SectionHead
            index="01"
            eyebrow="What we do"
            title="Eight capabilities, one production and support system."
            intro="Each capability page explains what is done, how it is controlled and what evidence a buyer should ask for."
          />
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((capability, index) => {
              const Icon = iconMap[capability.icon] || Factory
              return (
                <Reveal key={capability.slug} delay={index * 40}>
                  <Link
                    to={`/capabilities/${capability.slug}`}
                    className="group flex h-full flex-col border-t border-dashed border-ink-900/25 pt-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-9 w-9 items-center justify-center border border-ink-900/20 text-ink-700 transition-colors group-hover:border-gold-500 group-hover:text-gold-600">
                        <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.4} />
                      </span>
                      <span className="font-display text-[1.6rem] leading-none tracking-[-0.04em] text-ink-200">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col pt-5">
                      <h2 className="font-display text-[1.15rem] leading-snug tracking-[-0.025em] text-ink-950 transition-colors group-hover:text-gold-600">
                        {capability.name}
                      </h2>
                      <p className="mt-2 flex-1 text-[0.8rem] leading-6 text-ink-600">{capability.short}</p>
                      <span className="mt-5 inline-flex items-center gap-1.5 border-t border-dashed border-ink-900/20 pt-3 font-mono text-[0.58rem] uppercase tracking-[0.02em] text-ink-900">
                        Read capability
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </span>
                    </div>
                  </Link>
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
              eyebrow="Production flow"
              title="Engineering intent has to survive the shop floor."
              intro="A design is only as good as the fabrication, machining and assembly that follow it. The production flow is arranged so each stage can be inspected before the next one covers it."
            />
            <div className="mt-8 border-t border-dashed border-ink-900/30 pt-5">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">[What to ask for]</p>
              <ul className="mt-3 space-y-2 text-[0.8rem] leading-6 text-ink-700">
                <li>Drawing revision and material certificates</li>
                <li>In-process dimensional and weld inspection records</li>
                <li>Assembly clearance, torque and run-in records</li>
                <li>Dispatch inspection and machine documentation</li>
              </ul>
              <p className="mt-3 font-mono text-[0.54rem] uppercase leading-5 tracking-[0.02em] text-ink-400">
                Exact documentation scope to be confirmed per order. [verify]
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="border-t border-dashed border-ink-900/30 pt-5">
              <StepList steps={productionFlow} />
            </div>
            <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              <div className="border-t border-dashed border-ink-900/25 pt-5">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400">[Engineering]</p>
                <h3 className="mt-2 font-display text-[1.1rem] leading-snug tracking-[-0.02em] text-ink-950">
                  Application-led selection.
                </h3>
                <p className="mt-2 text-[0.81rem] leading-6 text-ink-600">
                  Feed data and target product are reviewed before a machine or circuit is proposed.
                </p>
                <Link
                  to="/capabilities/rnd-engineering"
                  className="mt-4 inline-flex items-center gap-1.5 border-b border-ink-900/30 pb-1 font-mono text-[0.6rem] uppercase text-ink-950 transition-colors hover:border-gold-500 hover:text-gold-600"
                >
                  R&amp;D and engineering
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
              <div className="border-t border-dashed border-ink-900/25 pt-5">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400">[After-sales]</p>
                <h3 className="mt-2 font-display text-[1.1rem] leading-snug tracking-[-0.02em] text-ink-950">
                  Parts and service, identified correctly.
                </h3>
                <p className="mt-2 text-[0.81rem] leading-6 text-ink-600">
                  Machine records, serial numbers and photographs are used to confirm the correct part before dispatch.
                </p>
                <Link
                  to="/capabilities/spare-parts"
                  className="mt-4 inline-flex items-center gap-1.5 border-b border-ink-900/30 pb-1 font-mono text-[0.6rem] uppercase text-ink-950 transition-colors hover:border-gold-500 hover:text-gold-600"
                >
                  Spare parts capability
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Want to see how the machine is built?"
        copy="Ask about a factory visit, the inspection plan for your order or the documentation that will accompany the machine."
        primary={{ label: 'Request a factory conversation', to: '/contact?type=sales' }}
        secondary={{ label: 'Call us', href: site.phone.href }}
      />
    </>
  )
}
