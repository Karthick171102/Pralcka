import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Cog,
  Compass,
  Factory,
  Layers,
  LifeBuoy,
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import Accordion from '../components/ui/Accordion'
import CTASection from '../components/ui/CTASection'
import HeroBackdrop from '../components/ui/HeroBackdrop'
import ScrollCue from '../components/ui/ScrollCue'
import CategoryCard from '../components/cards/CategoryCard'
import ProjectCard from '../components/cards/ProjectCard'
import ResourceCard from '../components/cards/ResourceCard'
import SolutionFinder from '../components/sections/SolutionFinder'
import { allProducts, families, getProductsByFamily } from '../data/products'
import { projects } from '../data/projects'
import { homepageFaqs, resources } from '../data/resources'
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
    icon: Wrench,
    title: 'Low-maintenance design',
    body: 'Grouped service points, replaceable liners and ground-level access shorten the distance between inspection and production.',
  },
  {
    icon: Compass,
    title: 'Application expertise',
    body: 'We start with feed gradation, target product and site layout, then select the machine — not the other way around.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality assurance',
    body: 'Stage-wise inspection across fabrication, machining, assembly and dispatch, with records that follow the machine.',
  },
  {
    icon: LifeBuoy,
    title: 'Responsive support',
    body: 'Service, spares and technical guidance are routed to the team that can act on them, with the machine record to hand.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Custom configurations',
    body: 'Conveyor heights, chutes, screens and plant layouts are adapted to the site rather than forced into a standard envelope.',
  },
]

const featuredSolutions = [
  {
    eyebrow: 'Mobility-led',
    title: 'Track-mounted crushing',
    copy: 'Take the plant to the face. Tracked jaw, cone and VSI units for quarries and contract sites where haul distance is a cost you can remove.',
    bullets: ['Reposition without a crane', 'Primary to tertiary configurations', 'Integrated scalping and dust control'],
    to: '/solutions/mobile-crushing-plants',
    art: 'trackJaw',
  },
  {
    eyebrow: 'Specification-led',
    title: 'M-Sand and washing',
    copy: 'A sand circuit built around grading, shape and fines control — VSI shaping, classification, dewatering and water recirculation.',
    bullets: ['Controlled fines and grading', 'Fines recovery to improve yield', 'Compact classification options'],
    to: '/solutions/manufactured-sand',
    art: 'vsi',
  },
  {
    eyebrow: 'Outcome-led',
    title: 'Turnkey crushing plants',
    copy: 'One engineering team for process design, equipment, structures, installation and commissioning — with the interfaces owned.',
    bullets: ['Mass balance before equipment', 'Maintenance access designed in', 'Commissioning against targets'],
    to: '/solutions/turnkey-crushing-plants',
    art: 'jaw',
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

export default function Home() {
  useSeo({
    title: 'Pralcka Machinery — Engineered Crushing Solutions for Reliable Productivity',
    description:
      'Pralcka manufactures track-mounted, wheeled and stationary crushers, screens, washers and feeders in Madurai, India. Complete crushing and screening plant solutions backed by in-house manufacturing and service support.',
    path: '/',
    jsonLd: [faqSchema(homepageFaqs)],
  })

  const trackJaw = allProducts.find((product) => product.slug === 'track-jaw-prime')

  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[calc(100svh_-_72px)] flex-col overflow-hidden bg-ink-950 lg:min-h-[calc(100svh_-_108px)]">
        <HeroBackdrop />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 z-10 h-[1px] w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-500/50 to-transparent"
        />

        <div className="shell relative z-10 flex flex-1 items-center py-10 sm:py-12 lg:py-16">
          <div className="grid w-full gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
              </span>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-steel-300">
                Madurai, India <span className="mx-1 text-steel-600">/</span> Manufacturing since 1985
              </p>
            </div>

            <h1 className="display-1 mt-6 max-w-[15ch] text-white">
              Engineered
              <br />
              crushing solutions
              <br />
              <span className="text-brand-400">for reliable productivity.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[1.02rem] leading-7 text-steel-300 sm:text-lg sm:leading-8">
              Pralcka manufactures high-performance crushers, screens, washers and feeders for quarrying,
              mining, construction and aggregate applications.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button to="/contact?type=sales" size="lg" arrow>
                Request a tailored solution
              </Button>
              <Button to="/products" variant="outline-light" size="lg">
                Explore products
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
              {['Application engineering included', 'Spares and service support', 'Turnkey plant capability'].map(
                (item) => (
                  <li key={item} className="flex items-center gap-1.5 text-[0.72rem] text-steel-400">
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-brand-500" strokeWidth={2.4} />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-full bg-brand-500/[0.07] blur-3xl"
              />
              <div className="corner-frame relative border border-white/10 bg-white/[0.025]">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-steel-300">
                      Machine file
                    </span>
                  </div>
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-steel-500">
                    Track Jaw Prime
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="eyebrow-dark">Primary · Track-mounted</p>
                  <p className="mt-3 font-display text-[1.4rem] font-semibold leading-snug text-white">
                    {trackJaw?.tagline}
                  </p>

                  <dl className="mt-6 grid grid-cols-3 border-y border-white/10">
                    {trackJaw?.highlights?.map((item) => (
                      <div key={item.label} className="border-r border-white/10 px-3 py-3 first:pl-0 last:border-r-0 last:pr-0">
                        <dt className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-steel-500">
                          {item.label}
                        </dt>
                        <dd className="mt-1 font-display text-[0.86rem] font-medium leading-tight text-white">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Link
                      to={`/products/${trackJaw?.slug}`}
                      className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-brand-400 transition-colors hover:text-brand-300"
                    >
                      View the machine
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </Link>
                    <Link
                      to={`/diagrams#diagram-${trackJaw?.slug}`}
                      className="inline-flex items-center gap-1.5 text-[0.78rem] text-steel-300 transition-colors hover:text-white"
                    >
                      Technical diagram
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 border border-brand-500/40 bg-ink-950 px-3 py-2 sm:flex">
                <Factory aria-hidden="true" className="h-4 w-4 text-brand-500" strokeWidth={1.7} />
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel-300">
                  In-house manufactured
                </span>
              </div>
            </div>

            <p className="mt-8 text-right font-mono text-[0.55rem] uppercase tracking-[0.14em] text-steel-600">
              Illustrative specifications · confirm the current data sheet
            </p>
          </div>
          </div>
        </div>
        <ScrollCue />
      </section>

      {/* TRUST STRIP */}
      <section aria-label="Company proof points" className="border-y border-white/10 bg-ink-900">
        <div className="shell">
          <dl className="grid grid-cols-2 divide-white/10 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x">
            {trustPoints.map((point, index) => (
              <div
                key={point.label}
                className={`py-5 lg:px-5 ${index === 0 ? 'lg:pl-0' : ''} ${
                  index % 2 === 0 ? 'border-r border-white/10 pr-4 lg:border-r-0' : 'pl-4 lg:pl-5'
                } ${index < 2 ? 'border-b border-white/10 sm:border-b-0' : ''}`}
              >
                <dt className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-steel-500">
                  {point.detail}
                </dt>
                <dd className="mt-1.5 font-display text-[1.1rem] font-semibold leading-tight text-white">
                  {point.value}
                  <span className="mt-1 block text-[0.72rem] font-normal leading-5 text-steel-400">{point.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SOLUTION FINDER */}
      <section id="solution-finder" className="relative scroll-mt-24 overflow-hidden bg-paper py-16 sm:py-20 lg:py-24">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-light bg-grid opacity-40" />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHead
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
              <ul className="mt-8 space-y-4">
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
                    icon: BadgeCheck,
                    title: 'Send a structured brief',
                    body: 'Your inputs become an enquiry our application team can act on immediately.',
                  },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.title} className="flex gap-3.5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-ink-900/15 bg-white">
                        <Icon aria-hidden="true" className="h-4 w-4 text-brand-700" strokeWidth={1.7} />
                      </span>
                      <div>
                        <p className="font-display text-[0.92rem] font-semibold text-ink-900">{item.title}</p>
                        <p className="mt-0.5 text-[0.8rem] leading-6 text-steel-600">{item.body}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <Link
                to="/solutions"
                className="link-arrow mt-8 text-[0.84rem]"
              >
                Browse solutions by outcome
                <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <SolutionFinder />
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHead
            eyebrow="Product range"
            title="A complete crushing, screening and washing ecosystem."
            intro="Six product families, one engineering approach. Choose the mobility class and stage, and we will configure the circuit around it."
            action={
              <Button to="/products" variant="outline" arrow>
                View all products
              </Button>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {families.map((family, index) => (
              <Reveal key={family.key} delay={index * 60}>
                <CategoryCard
                  family={family}
                  count={getProductsByFamily(family.key).length}
                  index={index}
                />
              </Reveal>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink-900/10 pt-5">
            <p className="text-[0.78rem] text-steel-500">
              Not sure which family fits?{' '}
              <Link to="/contact?type=sales" className="font-medium text-ink-900 underline decoration-brand-500 decoration-2 underline-offset-2">
                Send your requirement
              </Link>{' '}
              and we will narrow it down.
            </p>
            <Link to="/compare" className="link-arrow text-[0.8rem]">
              Compare machines side by side
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY PRALCKA */}
      <section className="relative isolate overflow-hidden bg-ink-950 py-16 sm:py-20 lg:py-24">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-40" />
        <div aria-hidden="true" className="absolute inset-0 bg-hero-glow opacity-60" />
        <div className="shell relative grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHead
                tone="dark"
                eyebrow="Why Pralcka"
                title="Built for the way Indian plants actually run."
                intro="Crushing is an uptime business. The design decisions that matter are the ones that keep the chamber fed, the product in spec and the maintenance window short."
              />
              <Button to="/capabilities" variant="outline-light" className="mt-8" arrow>
                Our capabilities
              </Button>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
              {whyPoints.map((point, index) => {
                const Icon = point.icon
                return (
                  <div key={point.title} className="group bg-ink-950 p-6 transition-colors hover:bg-ink-900">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-9 w-9 items-center justify-center border border-white/15 text-brand-400 transition-colors group-hover:border-brand-500/50">
                        <Icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.6} />
                      </span>
                      <span className="font-mono text-[0.6rem] text-steel-600">0{index + 1}</span>
                    </div>
                    <h3 className="mt-5 font-display text-[1.02rem] font-semibold text-white">{point.title}</h3>
                    <p className="mt-2 text-[0.82rem] leading-6 text-steel-400">{point.body}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SOLUTIONS */}
      <section className="bg-paper py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHead
            eyebrow="Featured solutions"
            title="Start with the outcome, not the machine."
            intro="Three ways producers typically engage us. Each starts with a process problem and ends with a configured circuit."
            action={
              <Button to="/solutions" variant="outline" arrow>
                All solutions
              </Button>
            }
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredSolutions.map((solution, index) => (
              <Reveal key={solution.title} delay={index * 80}>
                <article className="group flex h-full flex-col overflow-hidden border border-ink-900/10 bg-white transition-shadow hover:shadow-lift">
                  <div className="flex items-center justify-between gap-3 border-b border-ink-900/10 bg-paper px-6 py-4">
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-brand-700">
                      {solution.eyebrow}
                    </span>
                    <span className="font-display text-[1.15rem] font-semibold text-ink-900/20">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-[1.25rem] font-semibold text-ink-900">{solution.title}</h3>
                    <p className="mt-2 text-[0.85rem] leading-6 text-steel-600">{solution.copy}</p>
                    <ul className="mt-4 space-y-2">
                      {solution.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-[0.78rem] text-ink-800">
                          <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" strokeWidth={2.2} />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={solution.to}
                      className="mt-auto inline-flex items-center gap-2 border-t border-ink-900/10 pt-4 text-[0.8rem] font-medium text-ink-900 transition-colors hover:text-brand-700"
                    >
                      Explore this solution
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MANUFACTURING */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2">
              {manufacturingSteps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={step.title} className="group bg-white p-6">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-10 w-10 items-center justify-center border border-ink-900/15 bg-steel-50 text-brand-700 transition-colors group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-ink-950">
                        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
                      </span>
                      <span className="font-mono text-[0.6rem] text-steel-400">0{index + 1}</span>
                    </div>
                    <h3 className="mt-5 font-display text-[1rem] font-semibold text-ink-900">{step.title}</h3>
                    <p className="mt-2 text-[0.8rem] leading-6 text-steel-600">{step.body}</p>
                  </div>
                )
              })}
            </div>
            <p className="mt-4 flex items-start gap-2 font-mono text-[0.58rem] uppercase leading-5 tracking-[0.1em] text-steel-500">
              <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
              Illustrative capability map. Approved factory, CNC, QA and spares photography to replace these panels
              before launch.
            </p>
          </div>

          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Manufacturing credibility"
              title="Precision manufacturing. Proven performance."
              intro="A crusher is a set of tolerances and decisions before it is a machine. We keep fabrication, machining, assembly and inspection in one production flow so engineering intent survives into the finished unit."
            />
            <ul className="mt-7 space-y-3.5">
              {[
                'In-house fabrication and CNC machining',
                'Stage-wise inspection with records',
                'Application-led configuration, not catalogue guesswork',
                'Spares identified against the machine record',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.86rem] text-ink-800">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.2} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-ink-900/10 py-5">
              <div>
                <p className="font-display text-[1.45rem] font-semibold text-ink-900">1985</p>
                <p className="mt-0.5 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-steel-500">Heritage</p>
              </div>
              <div>
                <p className="font-display text-[1.45rem] font-semibold text-ink-900">2009</p>
                <p className="mt-0.5 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-steel-500">Pralcka incorporated</p>
              </div>
              <div>
                <p className="font-display text-[1.45rem] font-semibold text-ink-900">{allProducts.length}</p>
                <p className="mt-0.5 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-steel-500">Machine lines</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/capabilities/manufacturing-facilities" arrow>
                Inside manufacturing
              </Button>
              <Button to="/capabilities/quality-assurance" variant="outline">
                Quality assurance
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="relative overflow-hidden bg-clay py-16 sm:py-20 lg:py-24">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-light bg-grid opacity-30" />
        <div className="shell relative">
          <SectionHead
            eyebrow="Installations"
            title="The proof is in the plant."
            intro="We publish installation profiles only when the machine, site, application and outcome can be verified and the customer has approved the record."
            action={
              <Button to="/projects" variant="outline" arrow>
                All installation profiles
              </Button>
            }
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <Reveal key={project.id} delay={index * 70}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-6 border border-ink-900/10 bg-ink-950 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-brand-400">Our proof standard</p>
              <h3 className="mt-2 font-display text-[1.2rem] font-semibold text-white">
                No borrowed logos. No recycled quotes.
              </h3>
              <p className="mt-2 max-w-2xl text-[0.84rem] leading-6 text-steel-400">
                A profile is only published when it can show the configuration, the site, the application and — where
                available — a measured outcome. Customer names and quotations appear only with written approval.
              </p>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-5">
              {proofStandard.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[0.78rem] text-steel-300">
                  <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" strokeWidth={2.2} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHead
            eyebrow="Resources"
            title="Technical material for the people who specify and run the plant."
            intro="Brochures, handbooks, selection guides and field notes. Documents are issued on request while the download library is finalised."
            action={
              <Button to="/resources" variant="outline" arrow>
                All resources
              </Button>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {resources.slice(0, 4).map((resource, index) => (
              <Reveal key={resource.slug} delay={index * 60}>
                <ResourceCard resource={resource} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink-900/10 bg-paper py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Before you enquire"
              title="The questions buyers ask first."
              intro="Straight answers on plant choice, configuration and what happens after you send an enquiry."
            />
            <Link to="/resources#crusher-faqs" className="link-arrow mt-6 text-[0.84rem]">
              More equipment FAQs
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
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
