import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Mail, MapPin, MessageCircle, Phone, X } from 'lucide-react'
import Logo from './Logo'
import Button from '../ui/Button'
import { navigation } from '../../data/navigation'
import { site } from '../../data/site'
import { cn } from '../../lib/utils'

export default function MobileMenu({ open, onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const restoreRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    restoreRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 30)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, summary, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(focusTimer)
      if (restoreRef.current instanceof HTMLElement) restoreRef.current.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ink-950 xl:hidden"
    >
      <div className="sticky top-0 z-10 flex h-[72px] shrink-0 items-center justify-between border-b border-white/10 bg-ink-950/95 px-5 backdrop-blur">
        <Logo tone="dark" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white hover:border-white/40"
        >
          <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
        </button>
      </div>

      <div className="flex-1 px-5 py-6">
        <nav aria-label="Mobile primary">
          <ul className="divide-y divide-white/[0.08]">
            {navigation.map((item) => {
              if (!item.children && !item.groups) {
                return (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className="flex items-center justify-between py-4 font-display text-[1.1rem] font-medium text-white"
                    >
                      {item.label}
                      <span aria-hidden="true" className="font-mono text-[0.65rem] text-steel-600">
                        0{navigation.indexOf(item) + 1}
                      </span>
                    </Link>
                  </li>
                )
              }

              return (
                <li key={item.label}>
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-[1.1rem] font-medium text-white [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className="h-4 w-4 text-steel-400 transition-transform group-open:rotate-180"
                        strokeWidth={1.8}
                      />
                    </summary>
                    <div className="pb-5 pl-1">
                      {item.groups ? (
                        <div className="space-y-5">
                          {item.groups.map((group) => (
                            <div key={group.title}>
                              <Link
                                to={group.to}
                                onClick={onClose}
                                className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-brand-500"
                              >
                                {group.title}
                              </Link>
                              <ul className="mt-2 grid gap-1.5">
                                {group.items.map((child) => (
                                  <li key={child.label}>
                                    <Link
                                      to={child.to}
                                      onClick={onClose}
                                      className="block py-1 text-[0.9rem] text-steel-300"
                                    >
                                      {child.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <ul className="grid gap-1">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <Link
                                to={child.to}
                                onClick={onClose}
                                className="block py-1.5 text-[0.92rem] text-steel-300"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </details>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mt-8 space-y-3">
          <Button to="/contact?type=sales" fullWidth size="lg" arrow onClick={onClose}>
            Request a Quote
          </Button>
          <div className="grid grid-cols-2 gap-3">
            <Button href={site.phone.href} variant="outline-light" icon={Phone}>
              Call sales
            </Button>
            <Button href={site.whatsapp.href} variant="outline-light" icon={MessageCircle}>
              WhatsApp
            </Button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-steel-500">Direct routes</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-[0.82rem]">
            {[
              { label: 'Service', to: '/contact?type=service' },
              { label: 'Spare parts', to: '/contact?type=spares' },
              { label: 'Dealer enquiry', to: '/contact?type=dealer' },
              { label: 'Careers', to: '/contact?type=careers' },
            ].map((link) => (
              <li key={link.label}>
                <Link to={link.to} onClick={onClose} className="text-steel-300 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 space-y-3 border-t border-white/10 pt-6 text-[0.82rem] text-steel-400">
          <a href={site.phone.href} className="flex items-center gap-3 hover:text-white">
            <Phone aria-hidden="true" className="h-4 w-4 text-brand-500" strokeWidth={1.8} />
            {site.phone.display}
          </a>
          <a href={`mailto:${site.email.sales}`} className="flex items-center gap-3 hover:text-white">
            <Mail aria-hidden="true" className="h-4 w-4 text-brand-500" strokeWidth={1.8} />
            {site.email.sales}
          </a>
          <p className="flex items-start gap-3">
            <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" strokeWidth={1.8} />
            <span>
              {site.address.line1}
              <br />
              {site.address.line2}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
