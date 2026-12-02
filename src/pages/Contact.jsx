import { useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  Clock,
  FileText,
  Handshake,
  Mail,
  MapPin,
  MessageCircle,
  PackageSearch,
  Phone,
  Users,
  Wrench,
} from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import SectionHead from '../components/ui/SectionHead'
import EnquiryForm from '../components/forms/EnquiryForm'
import CTASection from '../components/ui/CTASection'
import { contactRoutes, site } from '../data/site'
import { useSeo } from '../lib/useSeo'
import { breadcrumbSchema } from '../lib/schema'
import { cn } from '../lib/utils'

const routeIcons = {
  quote: FileText,
  wrench: Wrench,
  package: PackageSearch,
  handshake: Handshake,
  users: Users,
}

const routePhones = {
  sales: site.phone.sales,
  service: site.phone.service,
  spares: site.phone.spares,
  dealer: site.phone.sales,
  careers: site.phone.display,
}

const nextSteps = [
  {
    title: 'Acknowledgement',
    body: 'Your enquiry is logged and routed to the team that handles that subject.',
  },
  {
    title: 'Technical review',
    body: 'For sales enquiries, the application team reviews the material, capacity and site details.',
  },
  {
    title: 'A specific response',
    body: 'We reply with a starting configuration, a request for missing data, or a clear next step.',
  },
]

export default function Contact() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('type')
  const active = contactRoutes.some((route) => route.id === requested) ? requested : 'sales'
  const route = contactRoutes.find((item) => item.id === active) || contactRoutes[0]

  const selectRoute = (id) => {
    const next = new URLSearchParams(params)
    next.set('type', id)
    setParams(next, { replace: true })
  }

  useSeo({
    title: 'Contact Pralcka — Sales, Service, Spares, Dealers and Careers',
    description:
      'Contact Pralcka Machinery Manufacturing in Madurai. Routes for sales and plant enquiries, service requests, spare parts, dealer partnerships and careers.',
    path: '/contact',
    jsonLd: [
      breadcrumbSchema([
        { name: 'Home', to: '/' },
        { name: 'Contact', to: '/contact' },
      ]),
    ],
  })

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start with the right conversation."
        intro="Sales, service, spare parts, dealerships and careers each have a different route. Choose the one that fits so your enquiry reaches the team that can act on it."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Contact' }]}
        meta={[
          { label: 'Works', value: 'Madurai, India' },
          { label: 'Hours', value: 'Mon–Sat, 09:00–18:00' },
          { label: 'Response', value: 'One working day*' },
        ]}
        actions={
          <>
            <Button href={site.phone.href} icon={Phone} variant="light" size="lg">
              Call {site.phone.display}
            </Button>
            <Button href={site.whatsapp.href} variant="outline-light" size="lg" icon={MessageCircle}>
              WhatsApp
            </Button>
          </>
        }
      />

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-height)+32px)]">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-500">
                [Choose a route]
              </p>
              <div className="mt-4 border-t border-dashed border-ink-900/25">
                {contactRoutes.map((item) => {
                  const Icon = routeIcons[item.icon] || FileText
                  const isActive = item.id === active
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectRoute(item.id)}
                      aria-pressed={isActive}
                      className={cn(
                        'group flex w-full items-start gap-3 border-b border-dashed border-ink-900/20 py-3.5 text-left transition-colors',
                        isActive ? 'text-ink-950' : 'text-ink-700 hover:text-ink-950',
                      )}
                    >
                      <span
                        className={cn(
                          'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border transition-colors',
                          isActive
                            ? 'border-ink-950 bg-ink-950 text-cream-50'
                            : 'border-ink-900/20 text-ink-600 group-hover:border-gold-500 group-hover:text-gold-600',
                        )}
                      >
                        <Icon aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="font-display text-[1rem] tracking-[-0.02em]">{item.label}</span>
                          <ArrowRight
                            aria-hidden="true"
                            className={cn(
                              'h-3.5 w-3.5 shrink-0 transition-transform',
                              isActive ? 'text-gold-600' : 'text-ink-300 group-hover:translate-x-0.5',
                            )}
                            strokeWidth={1.6}
                          />
                        </span>
                        <span className="mt-1 block text-[0.75rem] leading-5 text-ink-500">
                          {item.description}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-7 border-t border-dashed border-ink-900/25 pt-5">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">
                  [Direct lines]
                </p>
                <dl className="mt-4 space-y-3 text-[0.82rem]">
                  <div>
                    <dt className="font-mono text-[0.55rem] uppercase tracking-[0.02em] text-ink-400">Sales</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${routePhones.sales.replace(/\s/g, '')}`}
                        className="text-ink-900 transition-colors hover:text-gold-600"
                      >
                        {routePhones.sales}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.55rem] uppercase tracking-[0.02em] text-ink-400">Service</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${routePhones.service.replace(/\s/g, '')}`}
                        className="text-ink-900 transition-colors hover:text-gold-600"
                      >
                        {routePhones.service}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.55rem] uppercase tracking-[0.02em] text-ink-400">Spares</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${routePhones.spares.replace(/\s/g, '')}`}
                        className="text-ink-900 transition-colors hover:text-gold-600"
                      >
                        {routePhones.spares}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.55rem] uppercase tracking-[0.02em] text-ink-400">Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${route.email}`}
                        className="text-ink-900 transition-colors hover:text-gold-600"
                      >
                        {route.email}
                      </a>
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 border-t border-dashed border-ink-900/20 pt-3 font-mono text-[0.55rem] uppercase leading-5 tracking-[0.02em] text-ink-400">
                  All numbers and addresses require verification before publication. [verify]
                </p>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <EnquiryForm type={active} key={active} />

            <div className="mt-10 grid gap-x-8 gap-y-6 border-t border-dashed border-ink-900/25 pt-6 sm:grid-cols-3">
              {nextSteps.map((step, index) => (
                <div key={step.title}>
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-gold-700">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-2 font-display text-[1.02rem] tracking-[-0.02em] text-ink-950">{step.title}</p>
                  <p className="mt-1 text-[0.76rem] leading-5 text-ink-500">{step.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[0.7rem] leading-5 text-ink-400">
              * Response commitment to be confirmed before publication. For a stopped plant, call the service line as
              well as submitting the form.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-t border-dashed border-ink-900/25 bg-cream-100/40">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHead
              index="02"
              eyebrow="Works and head office"
              title="Melamathur, Madurai."
              intro="Fabrication, machining, assembly and inspection are carried out at the works. Visits can be arranged for buyers, consultants and partners."
            />
            <div className="mt-8 space-y-5 border-t border-dashed border-ink-900/25 pt-5">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink-900/20 text-ink-700">
                  <MapPin aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-[0.86rem] text-ink-950">{site.address.line1}</p>
                  <p className="mt-0.5 text-[0.82rem] leading-6 text-ink-500">
                    {site.address.line2}, {site.address.country}
                    <br />
                    {site.address.pin}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink-900/20 text-ink-700">
                  <Clock aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-[0.86rem] text-ink-950">Business hours</p>
                  <p className="mt-0.5 text-[0.82rem] leading-6 text-ink-500">{site.hours}</p>
                  <p className="mt-0.5 font-mono text-[0.55rem] uppercase tracking-[0.02em] text-ink-400">
                    {site.hoursNote}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink-900/20 text-ink-700">
                  <Mail aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-[0.86rem] text-ink-950">General enquiries</p>
                  <a
                    href={`mailto:${site.email.general}`}
                    className="mt-0.5 block text-[0.82rem] leading-6 text-ink-500 transition-colors hover:text-gold-600"
                  >
                    {site.email.general}
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-dashed border-ink-900/20 pt-5">
              <Button href={site.whatsapp.href} variant="outline" icon={MessageCircle}>
                Message on WhatsApp
              </Button>
              <Button to="/contact?type=sales&request=factory-visit" variant="ghost" arrow>
                Request a visit
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="media-frame relative h-full min-h-[340px] border border-ink-900/20 bg-cream-100">
              <iframe
                title="Pralcka works location in Melamathur, Madurai"
                src={site.mapEmbed}
                className="h-full min-h-[340px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-3 text-[0.68rem] leading-5 text-ink-400">
              Map location is approximate pending confirmation of the full works address. [verify]
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Prefer to talk it through?"
        copy="Call the line that matches your need, or send the form and we will route it internally."
        primary={{ label: 'Request a consultation', to: '/contact?type=sales' }}
        secondary={{ label: 'Call sales', href: site.phone.href }}
        note={null}
      />
    </>
  )
}
