import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import Logo from './Logo'
import { footerColumns } from '../../data/navigation'
import { site } from '../../data/site'

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-ink-950 pb-[68px] text-cream-100 lg:pb-0">
      <div className="shell relative">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-cream-50/20 py-5 font-mono text-[0.62rem] uppercase tracking-[0.02em] text-cream-200/55">
          <span>Pralcka Machinery Manufacturing</span>
          <span>Madurai, Tamil Nadu, India</span>
        </div>

        <div className="border-b border-dashed border-cream-50/20 py-10 sm:py-12">
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.02em] text-cream-200/50">
            [Engineered crushing &amp; screening]
          </p>
          <p className="mt-4 font-display text-[clamp(3.4rem,11.6vw,11rem)] leading-[0.82] tracking-[-0.055em] text-cream-50">
            Pralcka
          </p>
        </div>

        <div className="grid gap-10 py-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo tone="dark" />
            <p className="mt-6 max-w-xs text-[0.9rem] leading-[1.7] text-cream-100/60">
              Crushers, screens, washers and feeders engineered in Madurai. In-house fabrication,
              machining, assembly and plant delivery.
            </p>
            <div className="mt-7 space-y-2.5 font-mono text-[0.68rem] uppercase tracking-[0.02em]">
              <a href={site.phone.href} className="block text-cream-100/70 transition-colors hover:text-gold-300">
                {site.phone.display}
              </a>
              <a
                href={`mailto:${site.email.sales}`}
                className="block text-cream-100/70 transition-colors hover:text-gold-300"
              >
                {site.email.sales}
              </a>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noreferrer"
                className="block text-cream-100/70 transition-colors hover:text-gold-300"
              >
                WhatsApp enquiries
              </a>
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title} className="lg:col-span-2">
              <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.02em] text-cream-200/45">
                {column.title}
              </h2>
              <ul className="mt-5 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[0.86rem] text-cream-100/70 transition-colors hover:text-gold-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-2">
            <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.02em] text-cream-200/45">
              Start here
            </h2>
            <p className="mt-5 text-[0.84rem] leading-6 text-cream-100/60">
              Send your material and capacity target and we will outline a starting configuration.
            </p>
            <Link
              to="/contact?type=sales"
              className="mt-5 inline-flex items-center gap-2 border-b border-cream-50/40 pb-1 font-mono text-[0.66rem] uppercase tracking-[0.02em] text-cream-50 transition-colors hover:border-gold-400 hover:text-gold-300"
            >
              Request a quote
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-dashed border-cream-50/20 py-6 font-mono text-[0.62rem] uppercase tracking-[0.02em] text-cream-200/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy" className="transition-colors hover:text-cream-50">
              Privacy
            </Link>
            <Link to="/contact?type=dealer" className="transition-colors hover:text-cream-50">
              Dealer enquiries
            </Link>
            <Link to="/diagrams" className="transition-colors hover:text-cream-50">
              Diagrams
            </Link>
            <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-cream-50">
              Back to top
              <ArrowUp aria-hidden="true" className="h-3 w-3" strokeWidth={1.6} />
            </a>
          </div>
        </div>

        <div className="border-t border-cream-50/10 py-4">
          <p className="max-w-4xl font-mono text-[0.56rem] uppercase leading-5 tracking-[0.02em] text-cream-200/35">
            Specifications, certifications, contact details and response commitments marked [verify] require
            written sign-off before publication. Technical illustrations are schematic and not to scale.
          </p>
        </div>
      </div>
    </footer>
  )
}
