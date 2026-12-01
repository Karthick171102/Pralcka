import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Logo from './Logo'
import Button from '../ui/Button'
import { footerColumns } from '../../data/navigation'
import { site } from '../../data/site'

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-ink-950 pb-[72px] text-steel-300 lg:pb-0">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-30" />
      <div className="shell relative">
        <div className="grid gap-10 border-b border-white/10 py-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo tone="dark" />
            <p className="mt-5 max-w-xs text-[0.88rem] leading-6 text-steel-400">
              Crushing, screening, washing and feeding equipment engineered in Madurai, India. In-house
              manufacturing, application engineering and plant delivery.
            </p>
            <div className="mt-6 space-y-3 text-[0.84rem]">
              <a href={site.phone.href} className="flex items-center gap-3 transition-colors hover:text-white">
                <Phone aria-hidden="true" className="h-4 w-4 text-brand-500" strokeWidth={1.8} />
                {site.phone.display}
              </a>
              <a
                href={`mailto:${site.email.sales}`}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail aria-hidden="true" className="h-4 w-4 text-brand-500" strokeWidth={1.8} />
                {site.email.sales}
              </a>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4 text-brand-500" strokeWidth={1.8} />
                WhatsApp enquiries
              </a>
              <p className="flex items-start gap-3 leading-6">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" strokeWidth={1.8} />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}, {site.address.country}
                </span>
              </p>
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title} className="lg:col-span-2">
              <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel-500">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-[0.82rem] text-steel-300 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-2">
            <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel-500">Start here</h2>
            <p className="mt-4 text-[0.82rem] leading-6 text-steel-400">
              Not sure which machine fits? Send your material and capacity target and we will outline a
              starting configuration.
            </p>
            <Button to="/contact?type=sales" size="sm" className="mt-4" fullWidth arrow>
              Request a Quote
            </Button>
            <Link
              to="/resources"
              className="mt-3 inline-flex items-center gap-2 text-[0.78rem] text-brand-400 hover:text-brand-300"
            >
              Product brochures and guides
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-5 py-6 text-[0.68rem] text-steel-500 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName} All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy" className="transition-colors hover:text-steel-300">
              Privacy
            </Link>
            <Link to="/contact?type=dealer" className="transition-colors hover:text-steel-300">
              Dealer enquiries
            </Link>
            <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-steel-300">
              Back to top
              <ArrowUp aria-hidden="true" className="h-3 w-3" strokeWidth={2} />
            </a>
          </div>
        </div>

        <div className="border-t border-white/[0.06] py-4">
          <p className="max-w-4xl font-mono text-[0.58rem] leading-5 text-steel-600">
            Redesign preview. Specifications, certifications, contact details, response commitments and customer
            evidence marked [verify] or “pending approval” require written sign-off before publication. Technical
            illustrations are schematic and not to scale.
          </p>
        </div>
      </div>
    </footer>
  )
}
