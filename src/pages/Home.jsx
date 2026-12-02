import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cog,
  Compass,
  Factory,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import Button from '../components/ui/Button'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import Accordion from '../components/ui/Accordion'
import CTASection from '../components/ui/CTASection'
import Marquee from '../components/ui/Marquee'
import HeroBackdrop from '../components/ui/HeroBackdrop'
import ScrollCue from '../components/ui/ScrollCue'
import CategoryCard from '../components/cards/CategoryCard'
import ProjectCard from '../components/cards/ProjectCard'
import ResourceCard from '../components/cards/ResourceCard'
import SolutionFinder from '../components/sections/SolutionFinder'
import MachineArt from '../components/art/MachineArt'
import { allProducts, families, getProductsByFamily } from '../data/products'
import { projects } from '../data/projects'
import { homepageFaqs, resources } from '../data/resources'
import { solutions } from '../data/solutions'
import { site, trustPoints } from '../data/site'
import { useSeo } from '../lib/useSeo'
import { faqSchema } from '../lib/schema'

const whyPoints = [
  {
    icon: Cog,
    title: 'Robust engineering',
    body: 'Frames, drives and wear parts are specified for continuous duty in abrasive Indian rock — not light-duty intermittent operation.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality assurance',
    body: 'Stage-wise inspection across fabrication, machining, assembly and dispatch, with records that follow the machine.',
  },
  {
    icon: Compass,
    title: 'Application expertise',
    body: 'We start with feed gradation, target product and site layout, then select the machine — not the other way around.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Custom configurations',
    body: 'Conveyor heights, chutes, screens and plant layouts are adapted to the site rather than forced into a standard envelope.',
  },
]

const manufacturingSteps = [
  {
    icon: Factory,
    title: 'Fabrication',
    body: 'Structural and plate fabrication for crusher frames, chassis, hoppers and plant structures, controlled by drawing.',
  },
  {
    icon: Cog,
    title: 'CNC machining',
    body: 'Machined bearing housings, shafts and mating faces where fit and alignment decide service life.',
  },
  {
    icon: ShieldCheck,
    title: 'Assembly and testing',
    body: 'Sub-assembly and final assembly with clearance, torque and run-in checks recorded before dispatch.',
  },
  {
    icon: Layers,
    title: 'Spares and dispatch',
    body: 'Wear parts and critical spares identified against the machine record, with dispatch coordinated to site.',
  },
]

const proofStandard = [
  'The machine and configuration',
  'The site and application',
  'The measured outcome, where available',
  'Written customer approval',
]

const marqueeItems = [
  'Track-mounted plants',
  'Wheeled plants',
  'Stationary circuits',
  'Manufactured sand',
  'Washing & fines recovery',
  'Screening & classification',
  'Feeders & conveyors',
  'Turnkey delivery',
]

const featuredSolutionSlugs = ['primary-crushing', 'manufactured-sand', 'turnkey-crushing-plants']
const featuredSolutions = featuredSolutionSlugs
  .map((slug) => solutions.find((solution) => solution.slug === slug))
  .filter(Boolean)

export default function Home() {
  useSeo({
    title: 'Pralcka Machinery — Engineered Crushing Solutions for Reliable Productivity',
    description:
      'Pralcka manufactures track-mounted, wheeled and stationary crushers, screens, washers and feeders in Madurai, India. Complete crushing and screening plant solutions backed by in-house manufacturing and service support.',
    path: '/',
    jsonLd: [faqSchema(homepageFaqs)],
  })

  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950 text-cream-50">
        <HeroBackdrop />

        <div className="shell relative z-10 flex flex-1 flex-col pt-16 sm:pt-20 lg:pt-24">
          <div className="flex items-start justify-between gap-6 border-b border-dashed border-cream-50/25 py-3 sm:py-4">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.02em] text-cream-200/65">
              [Pralcka / Madurai]
            </p>
            <p className="hidden font-mono text-[0.64rem] uppercase tracking-[0.02em] text-cream-200/50 sm:block">
              [Since 1985]
            </p>
          </div>

          <div className="grid flex-1 content-center gap-x-8 gap-y-8 py-4 sm:py-8 lg:grid-cols-12 lg:py-8">
            <div className="lg:col-span-8">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.02em] text-cream-200/60">
                [Engineered crushing &amp; screening]
              </p>

              <h1 className="hero-title mt-5 max-w-[15ch] text-cream-50 sm:mt-7">
                <span className="line-mask">
                  <span>Engineered</span>
                </span>
                <span className="line-mask">
                  <span style={{ animationDelay: '0.12s' }}>crushing for</span>
                </span>
                <span className="line-mask">
                  <span style={{ animationDelay: '0.24s' }}>reliable output.</span>
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.55] text-cream-100/70 sm:mt-7 sm:text-[1.08rem] sm:leading-[1.7]">
                Crushers, screens, washers and feeders for quarrying, mining, construction and
                aggregate operations — engineered and built in one factory in Madurai, India.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3 sm:mt-9 sm:gap-y-4">
                <Button to="/contact?type=sales" variant="light" size="lg" arrow>
                  Request a quote
                </Button>
                <Button to="/products" variant="outline-light" size="lg">
                  Explore products
                </Button>
              </div>
            </div>

            <div className="hidden sm:block lg:col-span-4 lg:flex lg:flex-col lg:justify-end">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-dashed border-cream-50/25 pt-5 lg:grid-cols-1 lg:gap-y-6">
                <div>
                  <dt className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-cream-200/45">
                    Machine lines
                  </dt>
                  <dd className="mt-1 font-display text-[1.6rem] leading-none tracking-[-0.03em] text-cream-50">
                    {String(allProducts.length).padStart(2, '0')}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-cream-200/45">
                    Mobility classes
                  </dt>
                  <dd className="mt-1 font-display text-[1.6rem] leading-none tracking-[-0.03em] text-cream-50">
                    Track / Wheeled / Static
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-cream-200/45">
                    Delivery
                  </dt>
                  <dd className="mt-1 font-display text-[1.6rem] leading-none tracking-[-0.03em] text-cream-50">
                    Turnkey plants
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="flex items-end justify-between gap-6 border-t border-dashed border-cream-50/25 py-3 sm:py-4">
            <ScrollCue label="Scroll to explore" />
            <div className="hidden items-center gap-6 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-cream-200/45 md:flex">
              <span>{site.address.full}</span>
              <span aria-hidden="true">/</span>
              <span>Plant footage</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF MARQUEE */}
      <section aria-label="Capabilities" className="border-b border-dashed border-ink-900/25 bg-cream-50">
        <Marquee className="py-4" itemClassName="gap-8 pr-8">
          {marqueeItems.map((item) => (
            <span
              key={item}
              className="flex items-center gap-8 whitespace-nowrap font-mono text-[0.66rem] uppercase tracking-[0.02em] text-ink-500"
            >
              {item}
              <span aria-hidden="true" className="h-1 w-1 bg-gold-500" />
            </span>
          ))}
        </Marquee>
      </section>

      {/* STATEMENT */}
      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <p className="font-mono text-[0.66rem] uppercase leading-6 tracking-[0.02em] text-ink-500">
              [01 — The company]
            </p>
          </div>
          <div className="lg:col-span-9">
            <Reveal mask>
              <h2 className="display-2 max-w-[22ch] text-ink-950">
                We engineer the plant around your rock, then build, install and support it.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-8 border-t border-dashed border-ink-900/25 pt-6 sm:grid-cols-2 lg:grid-cols-3">
              <p className="text-[0.92rem] leading-[1.75] text-ink-600 sm:col-span-2">
                Feed gradation, target product, site layout and how the face will move decide the
                circuit. We start there, then select the crushers, screens and washers that hold that
                output shift after shift.
              </p>
              <ul className="space-y-3">
                {[
                  'In-house fabrication and CNC machining',
                  'Application-led machine selection',
                  'Spares identified against the machine record',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.84rem] text-ink-700">
                    <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-dashed border-ink-900/25 pt-6">
              {trustPoints.slice(0, 3).map((point) => (
                <div key={point.label}>
                  <dt className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-ink-400">
                    {point.label}
                  </dt>
                  <dd className="mt-2 font-display text-[1.6rem] leading-none tracking-[-0.03em] text-ink-950">
                    {point.value}
                  </dd>
                  <p className="mt-2 text-[0.76rem] leading-5 text-ink-500">{point.detail}</p>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 border-b border-ink-900/30 pb-1 font-mono text-[0.66rem] uppercase tracking-[0.02em] text-ink-950 transition-colors hover:border-gold-500 hover:text-gold-600"
              >
                About Pralcka
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </Link>
              <Link
                to="/capabilities"
                className="group inline-flex items-center gap-2 border-b border-ink-900/30 pb-1 font-mono text-[0.66rem] uppercase tracking-[0.02em] text-ink-950 transition-colors hover:border-gold-500 hover:text-gold-600"
              >
                Capabilities
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION FINDER */}
      <section id="solution-finder" className="scroll-mt-28 border-t border-dashed border-ink-900/25">
        <div className="shell grid gap-10 py-14 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHead
                index="02"
                eyebrow="Solution finder"
                title={
                  <>
                    Find the right
                    <br />
                    crushing solution.
                  </>
                }
                intro="Start with the material and the output you need to sell. We will suggest a starting configuration — then you can refine it with an application engineer."
              />
              <ul className="mt-9 space-y-5">
                {[
                  {
                    icon: Compass,
                    title: 'Start from the application',
                    body: 'Material, capacity, stage and mobility — not a product name you have to guess.',
                  },
                  {
                    icon: SlidersHorizontal,
                    title: 'Compare the trade-offs',
                    body: 'Track, wheeled or stationary, with the capacity range and configuration that fits.',
                  },
                  {
                    icon: Check,
                    title: 'Send a structured brief',
                    body: 'Your inputs become an enquiry our application team can act on immediately.',
                  },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.title} className="flex gap-4 border-t border-dashed border-ink-900/20 pt-4">
                      <Icon aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold-600" strokeWidth={1.5} />
                      <div>
                        <p className="text-[0.92rem] text-ink-950">{item.title}</p>
                        <p className="mt-1 text-[0.8rem] leading-6 text-ink-500">{item.body}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <Link
                to="/solutions"
                className="mt-8 inline-flex items-center gap-2 border-b border-ink-900/30 pb-1 font-mono text-[0.66rem] uppercase tracking-[0.02em] text-ink-950 transition-colors hover:border-gold-500 hover:text-gold-600"
              >
                Browse solutions by outcome
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <SolutionFinder />
          </div>
        </div>
      </section>

      {/* PRODUCT FAMILIES */}
      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          <SectionHead
            index="03"
            eyebrow="Product range"
            title="A complete crushing, screening and washing ecosystem."
            intro="Six product families, one engineering approach. Choose the mobility class and stage, and we will configure the circuit around it."
            action={
              <Button to="/products" variant="outline" arrow>
                View all products
              </Button>
            }
          />
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {families.map((family, index) => (
              <Reveal key={family.key} delay={index * 50}>
                <CategoryCard
                  family={family}
                  count={getProductsByFamily(family.key).length}
                  index={index}
                />
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-ink-900/25 pt-5">
            <p className="text-[0.8rem] text-ink-500">
              Not sure which family fits?{' '}
              <Link
                to="/contact?type=sales"
                className="text-ink-950 underline decoration-gold-500 decoration-1 underline-offset-4"
              >
                Send your requirement
              </Link>{' '}
              and we will narrow it down.
            </p>
            <Link
              to="/compare"
              className="inline-flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.02em] text-ink-950 transition-colors hover:text-gold-600"
            >
              Compare machines
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          <SectionHead
            index="04"
            eyebrow="Solutions"
            title="Start with the outcome, not the machine."
            intro="Three ways producers typically engage us. Each starts with a process problem and ends with a configured circuit."
            action={
              <Button to="/solutions" variant="outline" arrow>
                All solutions
              </Button>
            }
          />

          <div className="mt-10">
            {featuredSolutions.map((solution, index) => (
              <Reveal key={solution.slug}>
                <Link
                  to={`/solutions/${solution.slug}`}
                  className="group grid gap-6 border-t border-dashed border-ink-900/25 py-8 lg:grid-cols-12 lg:items-center"
                >
                  <div className="flex items-baseline gap-4 lg:col-span-1">
                    <span className="font-mono text-[0.6rem] uppercase text-ink-400">
                      [{String(index + 1).padStart(2, '0')}]
                    </span>
                  </div>
                  <div className="media-frame aspect-[16/10] bg-clay lg:col-span-4">
                    <div aria-hidden="true" className="absolute inset-0 bg-grid-light bg-grid opacity-35" />
                    <MachineArt
                      variant={solution.art}
                      decorative
                      className="absolute inset-0 h-full w-full p-5 sm:p-7"
                    />
                  </div>
                  <div className="lg:col-span-5 lg:pl-4">
                    <h3 className="display-3 text-ink-950 transition-colors group-hover:text-gold-600">
                      {solution.name}
                    </h3>
                    <p className="mt-3 max-w-lg text-[0.88rem] leading-[1.7] text-ink-600">
                      {solution.summary}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.02em] text-ink-950">
                      <span className="link-roll">
                        <span className="link-roll__track">
                          <span>Explore solution</span>
                          <span aria-hidden="true">Explore solution</span>
                        </span>
                      </span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} />
                    </span>
                  </div>
                  <div className="hidden justify-end lg:col-span-2 lg:flex">
                    <span className="flex h-12 w-12 items-center justify-center border border-ink-900/25 transition-colors group-hover:border-gold-500 group-hover:text-gold-600">
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.3} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="font-mono text-[0.66rem] uppercase leading-6 tracking-[0.02em] text-ink-500">
              [05 — Why Pralcka]
            </p>
            <h2 className="display-2 mt-6 max-w-[14ch] text-ink-950">
              Built for the way Indian plants actually run.
            </h2>
            <p className="mt-5 max-w-sm text-[0.92rem] leading-[1.75] text-ink-600">
              Crushing is an uptime business. The design decisions that matter keep the chamber fed,
              the product in spec and the maintenance window short.
            </p>
            <Button to="/capabilities" variant="outline" className="mt-7" arrow>
              Our capabilities
            </Button>
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-x-10 sm:grid-cols-2">
              {whyPoints.map((point, index) => {
                const Icon = point.icon
                return (
                  <div key={point.title} className="border-t border-dashed border-ink-900/25 py-6">
                    <div className="flex items-center justify-between gap-4">
                      <Icon aria-hidden="true" className="h-5 w-5 text-gold-600" strokeWidth={1.4} />
                      <span className="font-mono text-[0.58rem] uppercase text-ink-300">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[1.25rem] tracking-[-0.025em] text-ink-950">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-[0.84rem] leading-6 text-ink-600">{point.body}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MANUFACTURING */}
      <section className="relative isolate overflow-hidden bg-ink-950 text-cream-50">
        <div className="shell py-16 sm:py-20 lg:py-24">
          <SectionHead
            tone="dark"
            index="06"
            eyebrow="Manufacturing"
            title="Precision manufacturing. Proven performance."
            intro="A crusher is a set of tolerances and decisions before it is a machine. We keep fabrication, machining, assembly and inspection in one production flow so engineering intent survives into the finished unit."
            action={
              <Button to="/capabilities/manufacturing-facilities" variant="light" arrow>
                Inside manufacturing
              </Button>
            }
          />

          <div className="mt-12 grid gap-x-12 gap-y-0 sm:grid-cols-2">
            {manufacturingSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={step.title}
                  className="grid grid-cols-[auto_1fr] gap-5 border-t border-dashed border-cream-50/20 py-6"
                >
                  <div className="flex flex-col items-start gap-4">
                    <span className="font-mono text-[0.58rem] uppercase text-cream-200/40">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Icon aria-hidden="true" className="h-5 w-5 text-gold-300" strokeWidth={1.3} />
                  </div>
                  <div>
                    <h3 className="font-display text-[1.35rem] tracking-[-0.025em] text-cream-50">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-md text-[0.86rem] leading-[1.7] text-cream-100/55">
                      {step.body}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-dashed border-cream-50/25 pt-8">
            <div>
              <dt className="font-mono text-[0.56rem] uppercase tracking-[0.02em] text-cream-200/40">Heritage</dt>
              <dd className="mt-2 font-display text-[2rem] leading-none tracking-[-0.04em] text-cream-50">1985</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.56rem] uppercase tracking-[0.02em] text-cream-200/40">Pralcka incorporated</dt>
              <dd className="mt-2 font-display text-[2rem] leading-none tracking-[-0.04em] text-cream-50">2009</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.56rem] uppercase tracking-[0.02em] text-cream-200/40">Machine lines</dt>
              <dd className="mt-2 font-display text-[2rem] leading-none tracking-[-0.04em] text-cream-50">
                {String(allProducts.length).padStart(2, '0')}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          <SectionHead
            index="07"
            eyebrow="Installations"
            title="The proof is in the plant."
            intro="We publish installation profiles only when the machine, site, application and outcome can be verified and the customer has approved the record."
            action={
              <Button to="/projects" variant="outline" arrow>
                All installation profiles
              </Button>
            }
          />
          <div className="mt-10">
            {projects.slice(0, 3).map((project, index) => (
              <Reveal key={project.id}>
                <ProjectCard project={project} index={index} />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-8 border-t border-dashed border-ink-900/25 pt-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.02em] text-gold-700">
                [Our proof standard]
              </p>
              <h3 className="mt-3 font-display text-[1.9rem] leading-[1.05] tracking-[-0.035em] text-ink-950">
                No borrowed logos. No recycled quotes.
              </h3>
              <p className="mt-4 max-w-xl text-[0.88rem] leading-[1.75] text-ink-600">
                A profile is only published when it can show the configuration, the site and the
                application — and, where available, a measured outcome. Customer names and quotations
                appear only with written approval.
              </p>
            </div>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:col-span-6">
              {proofStandard.map((item) => (
                <li key={item} className="flex items-start gap-2.5 border-t border-dashed border-ink-900/20 pt-3 text-[0.82rem] text-ink-700">
                  <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section className="section border-t border-dashed border-ink-900/25 bg-cream-100/40">
        <div className="shell">
          <SectionHead
            index="08"
            eyebrow="Resources"
            title="Technical material for the people who specify and run the plant."
            intro="Brochures, handbooks, selection guides and field notes. Documents are issued on request while the download library is finalised."
            action={
              <Button to="/resources" variant="outline" arrow>
                All resources
              </Button>
            }
          />
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {resources.slice(0, 4).map((resource, index) => (
              <Reveal key={resource.slug} delay={index * 50}>
                <ResourceCard resource={resource} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHead
              index="09"
              eyebrow="Before you enquire"
              title="The questions buyers ask first."
              intro="Straight answers on plant choice, configuration and what happens after you send an enquiry."
            />
            <Link
              to="/resources#crusher-faqs"
              className="mt-6 inline-flex items-center gap-2 border-b border-ink-900/30 pb-1 font-mono text-[0.66rem] uppercase tracking-[0.02em] text-ink-950 transition-colors hover:border-gold-500 hover:text-gold-600"
            >
              More equipment FAQs
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <Accordion items={homepageFaqs} />
          </div>
        </div>
      </section>

      <CTASection
        title="Let’s build your next crushing solution."
        copy="Share your material, capacity target and site requirements. Our team will help you identify the right equipment and plant configuration."
        primary={{ label: 'Request a consultation', to: '/contact?type=sales' }}
        secondary={{ label: 'Call sales', href: site.phone.href }}
      />
    </>
  )
}
