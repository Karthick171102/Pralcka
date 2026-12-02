import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  DraftingCompass,
  Factory,
  Handshake,
  HardHat,
  Image,
  Layers,
  PackageSearch,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import SectionHead from '../components/ui/SectionHead'
import CTASection from '../components/ui/CTASection'
import NotFound from './NotFound'
import { capabilities, getCapability } from '../data/capabilities'
import { site } from '../data/site'
import { useSeo } from '../lib/useSeo'
import { breadcrumbSchema } from '../lib/schema'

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

const contactFor = (slug) => {
  if (slug === 'spare-parts') return { to: '/contact?type=spares', label: 'Request a spare part' }
  if (slug === 'service-maintenance') return { to: '/contact?type=service', label: 'Log a service request' }
  if (slug === 'dealer-partner-network') return { to: '/contact?type=dealer', label: 'Discuss a partnership' }
  return { to: `/contact?type=sales&interest=${slug}`, label: 'Talk to our team' }
}

export default function CapabilityDetail() {
  const { slug } = useParams()
  const capability = getCapability(slug)
  const Icon = capability ? iconMap[capability.icon] || Factory : Factory
  const related = capabilities.filter((item) => item.slug !== slug).slice(0, 3)
  const contact = contactFor(slug)

  useSeo({
    title: capability?.seo?.title || 'Capability not found',
    description: capability?.seo?.description || 'The requested capability page could not be found.',
    path: `/capabilities/${slug}`,
    jsonLd: capability
      ? [
          breadcrumbSchema([
            { name: 'Home', to: '/' },
            { name: 'Capabilities', to: '/capabilities' },
            { name: capability.name, to: `/capabilities/${capability.slug}` },
          ]),
        ]
      : [],
  })

  if (!capability) return <NotFound />

  return (
    <>
      <PageHero
        eyebrow="Capability"
        title={capability.name}
        intro={capability.summary}
        breadcrumbs={[
          { name: 'Home', to: '/' },
          { name: 'Capabilities', to: '/capabilities' },
          { name: capability.name },
        ]}
        meta={[
          { label: 'Function', value: capability.name },
          { label: 'Location', value: 'Madurai, India' },
          { label: 'Scope', value: 'In-house and field' },
        ]}
        actions={
          <>
            <Button to={contact.to} variant="light" size="lg" arrow>
              {contact.label}
            </Button>
            <Button to="/capabilities" variant="outline-light" size="lg">
              All capabilities
            </Button>
          </>
        }
      />

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-4 border-t border-dashed border-ink-900/30 pt-5">
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.02em] text-ink-500">
                [01 — How it works]
              </p>
              <span className="flex h-9 w-9 items-center justify-center border border-ink-900/20 text-gold-600">
                <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.4} />
              </span>
            </div>
            <h2 className="display-3 mt-6 max-w-[20ch] text-ink-950">Inside this capability.</h2>
            <p className="prose-p mt-5 max-w-2xl">{capability.intro}</p>

            <div className="mt-10 grid gap-x-10 sm:grid-cols-2">
              {capability.pillars.map((pillar, index) => (
                <div key={pillar.title} className="border-t border-dashed border-ink-900/25 py-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-gold-700">
                      Pillar
                    </span>
                    <span className="font-mono text-[0.58rem] text-ink-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-[1.15rem] leading-snug tracking-[-0.02em] text-ink-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[0.84rem] leading-[1.7] text-ink-600">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border-t border-dashed border-ink-900/30 pt-5">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">
                [What this means for a buyer]
              </p>
              <ul className="mt-4">
                {capability.proof.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 border-b border-dashed border-ink-900/20 py-3 text-[0.84rem] leading-6 text-ink-700"
                  >
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold-600" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <p className="text-[0.8rem] leading-6 text-ink-500">
                  Ask for the records that apply to your order. The exact documentation and scope are confirmed in
                  the quotation.
                </p>
                <Button to={contact.to} className="mt-5" fullWidth arrow>
                  {contact.label}
                </Button>
              </div>
            </div>

            <div className="mt-8 border-t border-dashed border-ink-900/20 pt-5">
              <div className="flex items-start gap-3">
                <Image aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-ink-500" strokeWidth={1.5} />
                <div>
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.02em] text-ink-400">
                    [Media note]
                  </p>
                  <p className="mt-1.5 text-[0.78rem] leading-6 text-ink-500">{capability.mediaNote}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section border-t border-dashed border-ink-900/25 bg-cream-100/40">
        <div className="shell">
          <SectionHead
            index="02"
            eyebrow="Related capabilities"
            title="How this connects to the rest of the delivery."
            action={
              <Button to="/capabilities" variant="outline" arrow>
                All capabilities
              </Button>
            }
          />
          <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-3">
            {related.map((item) => {
              const RelatedIcon = iconMap[item.icon] || Factory
              return (
                <Link
                  key={item.slug}
                  to={`/capabilities/${item.slug}`}
                  className="group border-t border-dashed border-ink-900/25 pt-4 transition-colors"
                >
                  <span className="flex h-8 w-8 items-center justify-center border border-ink-900/20 text-ink-700 transition-colors group-hover:border-gold-500 group-hover:text-gold-600">
                    <RelatedIcon aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <p className="mt-3 font-display text-[1.1rem] leading-tight tracking-[-0.02em] text-ink-950 transition-colors group-hover:text-gold-600">
                    {item.name}
                  </p>
                  <p className="mt-2 text-[0.8rem] leading-6 text-ink-600">{item.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-900">
                    Read more
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <CTASection
        title={`Need to discuss ${capability.name.toLowerCase()}?`}
        copy="Talk to the team that owns this part of the delivery. Bring the machine details, order reference or site requirement."
        primary={{ label: contact.label, to: contact.to }}
        secondary={{ label: 'Call us', href: site.phone.href }}
      />
    </>
  )
}
