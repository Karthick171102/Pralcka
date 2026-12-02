import Button from './Button'
import { site } from '../../data/site'

/**
 * Full-bleed editorial closing panel. Poster still, dark scrim, oversized
 * cream headline, bracket buttons and a dashed contact row.
 */
export default function CTASection({
  title = 'Let’s build your next crushing solution.',
  copy = 'Share your material, capacity target and site requirements. Our team will help you identify the right equipment and plant configuration.',
  primary = { label: 'Request a consultation', to: '/contact?type=sales' },
  secondary = { label: 'Call sales', href: site.phone.href },
  note = site.responseExpectation,
}) {
  return (
    <section className="relative isolate flex min-h-[78svh] flex-col overflow-hidden bg-ink-950 text-cream-50">
      <img
        src="/media/hero-plant-poster.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.55)_0%,rgba(8,8,8,0.25)_38%,rgba(8,8,8,0.9)_100%)]"
      />

      <div className="shell relative flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-6 border-b border-dashed border-cream-50/25 py-5">
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.02em] text-cream-200/60">
            [Next step]
          </p>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.02em] text-cream-200/60">
            Pralcka / Madurai
          </p>
        </div>

        <div className="flex flex-1 flex-col justify-end py-14 sm:py-16">
          <h2 className="hero-title max-w-[17ch] text-cream-50">{title}</h2>
          <p className="mt-6 max-w-xl text-[0.98rem] leading-[1.7] text-cream-100/70">{copy}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button to={primary?.to} href={primary?.href} variant="light" size="lg" arrow>
              {primary?.label}
            </Button>
            {secondary ? (
              <Button
                to={secondary.to}
                href={secondary.href}
                variant="outline-light"
                size="lg"
              >
                {secondary.label}
              </Button>
            ) : null}
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-dashed border-cream-50/25 pt-6 sm:grid-cols-3 lg:grid-cols-4">
            <div>
              <dt className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-cream-200/45">
                Sales
              </dt>
              <dd className="mt-1.5 text-[0.92rem] text-cream-50">
                <a href={site.phone.href} className="transition-colors hover:text-gold-300">
                  {site.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-cream-200/45">
                Email
              </dt>
              <dd className="mt-1.5 text-[0.92rem] text-cream-50">
                <a href={`mailto:${site.email.sales}`} className="transition-colors hover:text-gold-300">
                  {site.email.sales}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-cream-200/45">
                Works
              </dt>
              <dd className="mt-1.5 text-[0.92rem] leading-6 text-cream-50">
                {site.address.line1}
                <br />
                {site.address.line2}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-cream-200/45">
                Response
              </dt>
              <dd className="mt-1.5 text-[0.92rem] leading-6 text-cream-100/70">{note}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
