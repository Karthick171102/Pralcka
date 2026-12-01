import { Phone } from 'lucide-react'
import Button from './Button'
import { site } from '../../data/site'

export default function CTASection({
  title = 'Let’s build your next crushing solution',
  copy = 'Share your material, capacity target and site requirements. Our team will help you identify the right equipment and plant configuration.',
  primary = { label: 'Request a consultation', to: '/contact?type=sales' },
  secondary = { label: 'Call sales', href: site.phone.href },
  note = site.responseExpectation,
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-50" />
      <div aria-hidden="true" className="absolute inset-0 bg-hero-glow" />
      <div
        aria-hidden="true"
        className="absolute -right-20 top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 rounded-full border border-white/[0.06] lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute -right-2 top-1/2 hidden h-[260px] w-[260px] -translate-y-1/2 rounded-full border border-brand-500/20 lg:block"
      />
      <div className="shell relative py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-7 bg-brand-500" />
              <span className="eyebrow-dark">Next step</span>
            </div>
            <h2 className="display-2 max-w-3xl text-white">{title}</h2>
            <p className="mt-5 max-w-2xl text-[1rem] leading-7 text-steel-300">{copy}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button to={primary.to} href={primary.href} size="lg" arrow>
                {primary.label}
              </Button>
              <Button
                to={secondary?.to}
                href={secondary?.href}
                variant="outline-light"
                size="lg"
                icon={secondary?.href?.startsWith('tel:') ? Phone : undefined}
              >
                {secondary?.label}
              </Button>
            </div>
            {note ? (
              <p className="mt-6 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-steel-500">
                {note} <span className="text-steel-600">[confirm]</span>
              </p>
            ) : null}
          </div>
          <div className="lg:col-span-4">
            <div className="border border-white/10 bg-white/[0.03] p-6">
              <p className="tech-label text-steel-500">Direct lines</p>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="text-steel-500">Sales</dt>
                  <dd className="mt-0.5">
                    <a href={site.phone.href} className="font-medium text-white hover:text-brand-400">
                      {site.phone.display}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-steel-500">Email</dt>
                  <dd className="mt-0.5">
                    <a href={`mailto:${site.email.sales}`} className="font-medium text-white hover:text-brand-400">
                      {site.email.sales}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-steel-500">Works</dt>
                  <dd className="mt-0.5 leading-6 text-steel-300">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </dd>
                </div>
              </dl>
              <p className="mt-5 border-t border-white/10 pt-4 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-steel-600">
                Contact details pending verification
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
