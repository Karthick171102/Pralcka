import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, X } from 'lucide-react'
import Logo from './Logo'
import Button from '../ui/Button'
import { navigation } from '../../data/navigation'
import { site } from '../../data/site'

export default function MobileMenu({ open, onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const restoreRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    restoreRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.__lenis?.stop()
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40)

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
      window.__lenis?.start()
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
      className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-cream-50 text-ink-950 xl:hidden"
    >
      <div className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b border-dashed border-ink-900/20 bg-cream-50/95 px-5 backdrop-blur">
        <Logo tone="light" compact />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex h-10 w-10 items-center justify-center text-ink-900 transition-colors hover:text-gold-600"
        >
          <X aria-hidden="true" className="h-6 w-6" strokeWidth={1.4} />
        </button>
      </div>

      <nav aria-label="Mobile primary" className="flex-1 px-5 pt-6">
        <ul className="border-t border-dashed border-ink-900/20">
          {navigation.map((item, index) => {
            const hasMenu = item.children || item.groups
            return (
              <li key={item.label} className="border-b border-dashed border-ink-900/20">
                {hasMenu ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[0.58rem] uppercase text-ink-400">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-[1.65rem] leading-tight tracking-[-0.03em]">
                          {item.label}
                        </span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-ink-500 transition-transform duration-300 group-open:rotate-180"
                        strokeWidth={1.3}
                      />
                    </summary>
                    <div className="pb-5 pl-8">
                      {item.groups ? (
                        <div className="grid grid-cols-2 gap-x-5 gap-y-5">
                          {item.groups.map((group) => (
                            <div key={group.title}>
                              <Link
                                to={group.to}
                                onClick={onClose}
                                className="font-mono text-[0.6rem] uppercase text-gold-600"
                              >
                                {group.title}
                              </Link>
                              <ul className="mt-2 space-y-1">
                                {group.items.map((child) => (
                                  <li key={child.label}>
                                    <Link
                                      to={child.to}
                                      onClick={onClose}
                                      className="block py-0.5 text-[0.84rem] text-ink-600"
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
                        <ul className="grid grid-cols-2 gap-x-5 gap-y-1">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <Link
                                to={child.to}
                                onClick={onClose}
                                className="block py-1 text-[0.88rem] text-ink-600"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </details>
                ) : (
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className="flex items-baseline gap-3 py-4"
                  >
                    <span className="font-mono text-[0.58rem] uppercase text-ink-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-[1.65rem] leading-tight tracking-[-0.03em]">
                      {item.label}
                    </span>
                  </Link>
                )}
              </li>
            )
          })}
        </ul>

        <div className="mt-8 flex flex-col gap-3">
          <Button to="/contact?type=sales" fullWidth size="lg" arrow onClick={onClose}>
            Request a quote
          </Button>
          <Button to="/contact" fullWidth size="lg" variant="outline" onClick={onClose}>
            Contact the team
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-dashed border-ink-900/20 pt-6 pb-10">
          <div>
            <p className="font-mono text-[0.58rem] uppercase text-ink-400">[Sales]</p>
            <a href={site.phone.href} className="mt-2 block text-[0.9rem] text-ink-900">
              {site.phone.display}
            </a>
            <a href={`mailto:${site.email.sales}`} className="mt-1 block text-[0.82rem] text-ink-600">
              {site.email.sales}
            </a>
          </div>
          <div>
            <p className="font-mono text-[0.58rem] uppercase text-ink-400">[Works]</p>
            <p className="mt-2 text-[0.82rem] leading-6 text-ink-600">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
          </div>
        </div>
      </nav>
    </div>
  )
}
