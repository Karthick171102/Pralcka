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
            <Button href={site.phone.href} icon={Phone} size="lg">
              Call {site.phone.display}
            </Button>
            <Button href={site.whatsapp.href} variant="outline-light" size="lg" icon={MessageCircle}>
              WhatsApp
            </Button>
          </>
        }
      />

      <section className="bg-paper py-12 sm:py-16">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-10">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="tech-label">Choose a route</p>
              <div className="mt-3 space-y-2">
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
                        'group flex w-full items-start gap-3 border p-4 text-left transition-colors',
                        isActive
                          ? 'border-ink-900 bg-ink-950 text-white'
                          : 'border-ink-900/10 bg-white text-ink-900 hover:border-ink-900/30',
                      )}
                    >
                      <span
                        className={cn(
                          'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border',
                          isActive
                            ? 'border-amber-500/50 bg-amber-500/10 text-amber-400'
                            : 'border-ink-900/15 text-amber-700',
                        )}
                      >
                        <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.7} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-[0.86rem] font-medium">{item.label}</span>
                          <ArrowRight
                            aria-hidden="true"
                            className={cn(
                              'h-3.5 w-3.5 shrink-0 transition-transform',
                              isActive ? 'text-amber-400' : 'text-steel-400 group-hover:translate-x-0.5',
                            )}
                            strokeWidth={1.8}
                          />
                        </span>
                        <span
                          className={cn(
                            'mt-1 block text-[0.74rem] leading-5',
                            isActive ? 'text-steel-400' : 'text-steel-600',
                          )}
                        >
                          {item.description}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-5 border border-ink-900/10 bg-white p-5">
                <p className="tech-label">Direct lines</p>
                <dl className="mt-3 space-y-3 text-[0.8rem]">
                  <div>
                    <dt className="text-steel-500">Sales</dt>
                    <dd className="mt-0.5">
                      <a href={`tel:${routePhones.sales.replace(/\s/g, '')}`} className="font-medium text-ink-900 hover:text-amber-700">
                        {routePhones.sales}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-steel-500">Service</dt>
                    <dd className="mt-0.5">
                      <a href={`tel:${routePhones.service.replace(/\s/g, '')}`} className="font-medium text-ink-900 hover:text-amber-700">
                        {routePhones.service}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-steel-500">Spares</dt>
                    <dd className="mt-0.5">
                      <a href={`tel:${routePhones.spares.replace(/\s/g, '')}`} className="font-medium text-ink-900 hover:text-amber-700">
                        {routePhones.spares}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-steel-500">Email</dt>
                    <dd className="mt-0.5">
                      <a href={`mailto:${route.email}`} className="font-medium text-ink-900 hover:text-amber-700">
                        {route.email}
                      </a>
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 border-t border-ink-900/10 pt-3 font-mono text-[0.55rem] uppercase leading-5 tracking-[0.1em] text-steel-500">
                  All numbers and addresses require verification before publication. [verify]
                </p>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <EnquiryForm type={active} key={active} />

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {nextSteps.map((step, index) => (
                <div key={step.title} className="border border-ink-900/10 bg-white p-4">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-amber-700">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-2 text-[0.84rem] font-medium text-ink-900">{step.title}</p>
                  <p className="mt-1 text-[0.76rem] leading-5 text-steel-600">{step.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[0.7rem] leading-5 text-steel-500">
              * Response commitment to be confirmed before publication. For a stopped plant, call the service line as
              well as submitting the form.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Works and head office"
              title="Melamathur, Madurai."
              intro="Fabrication, machining, assembly and inspection are carried out at the works. Visits can be arranged for buyers, consultants and partners."
            />
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink-900/15 text-amber-700">
                  <MapPin aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-[0.86rem] font-medium text-ink-900">{site.address.line1}</p>
                  <p className="mt-0.5 text-[0.82rem] leading-6 text-steel-600">
                    {site.address.line2}, {site.address.country}
                    <br />
                    {site.address.pin}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink-900/15 text-amber-700">
                  <Clock aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-[0.86rem] font-medium text-ink-900">Business hours</p>
                  <p className="mt-0.5 text-[0.82rem] leading-6 text-steel-600">{site.hours}</p>
                  <p className="mt-0.5 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-steel-500">
                    {site.hoursNote}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink-900/15 text-amber-700">
                  <Mail aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-[0.86rem] font-medium text-ink-900">General enquiries</p>
                  <a
                    href={`mailto:${site.email.general}`}
                    className="mt-0.5 block text-[0.82rem] leading-6 text-steel-600 hover:text-amber-700"
                  >
                    {site.email.general}
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={site.whatsapp.href} variant="outline" icon={MessageCircle}>
                Message on WhatsApp
              </Button>
              <Button to="/contact?type=sales&request=factory-visit" variant="ghost" arrow>
                Request a visit
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[320px] overflow-hidden border border-ink-900/10 bg-paper">
              <iframe
                title="Pralcka works location in Melamathur, Madurai"
                src={site.mapEmbed}
                className="h-full min-h-[320px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-2 text-[0.68rem] leading-5 text-steel-500">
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
