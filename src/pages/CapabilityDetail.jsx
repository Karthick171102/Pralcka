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
            <Button to={contact.to} size="lg" arrow>
              {contact.label}
            </Button>
            <Button to="/capabilities" variant="outline-light" size="lg">
              All capabilities
            </Button>
          </>
        }
        aside={
          <div className="corner-frame border border-white/10 bg-white/[0.025] p-5">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
              <span className="flex items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel-300">
                <Icon aria-hidden="true" className="h-3.5 w-3.5 text-brand-500" strokeWidth={1.8} />
                {capability.name}
              </span>
              <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel-600">
                Pralcka / Madurai
              </span>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <dt className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-steel-500">Scope</dt>
                <dd className="mt-1 font-display text-[0.92rem] font-medium leading-snug text-white">In-house and field</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-steel-500">Location</dt>
                <dd className="mt-1 font-display text-[0.92rem] font-medium leading-snug text-white">Madurai, India</dd>
              </div>
            </dl>
            <p className="mt-4 border-t border-white/10 pt-4 text-[0.72rem] leading-5 text-steel-500">
              Capability scope and evidence are confirmed per order.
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
              <span className="eyebrow">How it works</span>
            </div>
            <h2 className="display-3 mt-4 text-ink-900">Inside this capability.</h2>
            <p className="prose-p mt-4">{capability.intro}</p>

            <div className="mt-8 grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2">
              {capability.pillars.map((pillar, index) => (
                <div key={pillar.title} className="bg-paper p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-brand-700">
                      Pillar
                    </span>
                    <span className="font-mono text-[0.58rem] text-steel-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-[1rem] font-semibold text-ink-900">{pillar.title}</h3>
                  <p className="mt-2 text-[0.81rem] leading-6 text-steel-600">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-ink-900/10 bg-paper p-6">
              <p className="tech-label">What this means for a buyer</p>
              <ul className="mt-4 space-y-3">
                {capability.proof.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.83rem] leading-6 text-ink-800">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.2} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-ink-900/10 pt-5">
                <p className="text-[0.78rem] leading-6 text-steel-600">
                  Ask for the records that apply to your order. The exact documentation and scope are confirmed in
                  the quotation.
                </p>
                <Button to={contact.to} className="mt-4" fullWidth arrow>
                  {contact.label}
                </Button>
              </div>
            </div>

            <div className="mt-4 border border-dashed border-ink-900/20 bg-white p-5">
              <div className="flex items-start gap-3">
                <Image aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" strokeWidth={1.7} />
                <div>
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel-500">
                    Media note
                  </p>
                  <p className="mt-1.5 text-[0.78rem] leading-6 text-steel-600">{capability.mediaNote}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Related capabilities"
            title="How this connects to the rest of the delivery."
            action={
              <Button to="/capabilities" variant="outline" arrow>
                All capabilities
              </Button>
            }
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {related.map((item) => {
              const RelatedIcon = iconMap[item.icon] || Factory
              return (
                <Link
                  key={item.slug}
                  to={`/capabilities/${item.slug}`}
                  className="group border border-ink-900/10 bg-white p-5 transition-colors hover:border-ink-900/30"
                >
                  <span className="flex h-8 w-8 items-center justify-center border border-ink-900/15 text-brand-700">
                    <RelatedIcon aria-hidden="true" className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                  <p className="mt-3 font-display text-[0.98rem] font-semibold text-ink-900 group-hover:text-brand-700">
                    {item.name}
                  </p>
                  <p className="mt-1.5 text-[0.78rem] leading-6 text-steel-600">{item.short}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[0.74rem] font-medium text-ink-900">
                    Read more
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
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
