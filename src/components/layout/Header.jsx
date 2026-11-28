import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Mail, MapPin, Menu, MessageCircle, Phone } from 'lucide-react'
import Logo from './Logo'
import Button from '../ui/Button'
import MobileMenu from './MobileMenu'
import { navigation } from '../../data/navigation'
import { site } from '../../data/site'
import { cn } from '../../lib/utils'

function navClass(active) {
  return cn(
    'relative flex items-center gap-1 rounded-sm px-2.5 py-2 text-[0.8rem] font-medium transition-colors',
    active ? 'text-white' : 'text-steel-300 hover:text-white',
  )
}

export default function Header() {
  const [openIndex, setOpenIndex] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    setOpenIndex(null)
    setMobileOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setOpenIndex(null)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpenIndex(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const isActive = (item) => {
    if (item.to === '/') return location.pathname === '/'
    return location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
  }

  return (
    <header ref={headerRef}>
      <div className="hidden border-b border-white/[0.06] bg-ink-950 lg:block">
        <div className="shell flex h-9 items-center justify-between gap-6">
          <div className="flex items-center gap-5 text-[0.68rem] text-steel-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden="true" className="h-3 w-3 text-amber-500" strokeWidth={1.8} />
              Madurai, Tamil Nadu
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-white/10" />
            <span className="font-mono uppercase tracking-[0.12em]">Manufacturing since 1985</span>
          </div>
          <div className="flex items-center gap-5 text-[0.7rem] text-steel-400">
            <a href={site.phone.href} className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <Phone aria-hidden="true" className="h-3 w-3" strokeWidth={1.8} />
              {site.phone.display}
            </a>
            <a
              href={`mailto:${site.email.sales}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail aria-hidden="true" className="h-3 w-3" strokeWidth={1.8} />
              {site.email.sales}
            </a>
            <Link to="/contact?type=dealer" className="text-amber-400 transition-colors hover:text-amber-300">
              Dealer enquiries
            </Link>
          </div>
        </div>
      </div>

      <div
        className={cn(
          'sticky top-0 z-50 border-b bg-ink-950/95 backdrop-blur-md transition-shadow',
          scrolled ? 'border-white/10 shadow-[0_12px_32px_-18px_rgba(0,0,0,0.9)]' : 'border-white/[0.06]',
        )}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          <Logo tone="dark" />

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {navigation.map((item, index) => {
                const hasMenu = item.children || item.groups
                const active = isActive(item)
                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => hasMenu && setOpenIndex(index)}
                    onMouseLeave={() => hasMenu && setOpenIndex(null)}
                  >
                    {hasMenu ? (
                      <>
                        <button
                          type="button"
                          className={navClass(active)}
                          aria-expanded={openIndex === index}
                          aria-haspopup="true"
                          aria-controls={`nav-panel-${index}`}
                          onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        >
                          {item.label}
                          <ChevronDown
                            aria-hidden="true"
                            className={cn(
                              'h-3.5 w-3.5 text-steel-500 transition-transform',
                              openIndex === index && 'rotate-180 text-amber-500',
                            )}
                            strokeWidth={1.8}
                          />
                          {active ? (
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-2.5 -bottom-[1px] h-px bg-amber-500"
                            />
                          ) : null}
                        </button>
                        {openIndex === index ? (
                          <div
                            id={`nav-panel-${index}`}
                            className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
                          >
                            <div
                              className={cn(
                                'border border-white/10 bg-ink-950 p-5 shadow-2xl',
                                item.groups
                                  ? 'w-[min(92vw,880px)]'
                                  : 'w-[min(88vw,340px)]',
                              )}
                            >
                              {item.groups ? (
                                <div className="grid grid-cols-4 gap-x-6 gap-y-6">
                                  {item.groups.map((group) => (
                                    <div key={group.title}>
                                      <Link
                                        to={group.to}
                                        className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-amber-500 hover:text-amber-300"
                                      >
                                        {group.title}
                                      </Link>
                                      <ul className="mt-2.5 space-y-1.5">
                                        {group.items.map((child) => (
                                          <li key={child.label}>
                                            <Link
                                              to={child.to}
                                              className="block text-[0.82rem] text-steel-300 transition-colors hover:text-white"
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
                                <div>
                                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-steel-500">
                                    {item.label}
                                  </p>
                                  <ul className="mt-3 grid gap-1">
                                    {item.children.map((child) => (
                                      <li key={child.label}>
                                        <Link
                                          to={child.to}
                                          className="flex items-center justify-between gap-4 rounded-sm px-2 py-2 text-[0.84rem] text-steel-300 transition-colors hover:bg-white/5 hover:text-white"
                                        >
                                          {child.label}
                                          <span aria-hidden="true" className="text-steel-600">
                                            /
                                          </span>
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                                <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-steel-600">
                                  Need help choosing?
                                </p>
                                <Link
                                  to="/contact?type=sales"
                                  className="text-[0.72rem] font-medium text-amber-400 hover:text-amber-300"
                                >
                                  Talk to an engineer
                                </Link>
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </>
                    ) : (
                      <NavLink to={item.to} className={({ isActive: linkActive }) => navClass(linkActive)}>
                        {item.label}
                        {active ? (
                          <span aria-hidden="true" className="absolute inset-x-2.5 -bottom-[1px] h-px bg-amber-500" />
                        ) : null}
                      </NavLink>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noreferrer"
              aria-label="Message Pralcka on WhatsApp"
              className="hidden h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-steel-300 transition-colors hover:border-white/40 hover:text-white sm:inline-flex"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
            </a>
            <Button to="/contact?type=sales" size="sm" className="hidden sm:inline-flex" arrow>
              Request a Quote
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white transition-colors hover:border-white/40 xl:hidden"
            >
              <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}
