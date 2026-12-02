import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu } from 'lucide-react'
import Logo from './Logo'
import Button from '../ui/Button'
import MobileMenu from './MobileMenu'
import { navigation } from '../../data/navigation'
import { cn } from '../../lib/utils'

function NavItem({ item, index, open, setOpen, scrolled, active }) {
  const hasMenu = item.children || item.groups

  const base = cn(
    'inline-flex h-10 items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[-0.01em] transition-colors duration-300',
    scrolled ? 'text-ink-700 hover:text-gold-600' : 'text-cream-100/80 hover:text-cream-50',
    (open || active) && (scrolled ? 'text-gold-600' : 'text-cream-50'),
  )

  if (!hasMenu) {
    return (
      <NavLink to={item.to} className={({ isActive }) => cn(base, isActive && (scrolled ? 'text-gold-600' : 'text-cream-50'))}>
        {item.label}
      </NavLink>
    )
  }

  return (
    <button
      type="button"
      className={base}
      aria-expanded={open}
      aria-haspopup="true"
      aria-controls={`nav-panel-${index}`}
      onMouseEnter={() => setOpen(index)}
      onFocus={() => setOpen(index)}
      onClick={() => setOpen(open ? null : index)}
    >
      {item.label}
      <ChevronDown
        aria-hidden="true"
        className={cn('h-3 w-3 transition-transform duration-300', open && 'rotate-180')}
        strokeWidth={1.5}
      />
    </button>
  )
}

export default function Header() {
  const [openIndex, setOpenIndex] = useState(null)
  const [panelItem, setPanelItem] = useState(null)
  const [panelVisible, setPanelVisible] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)
  const closeTimer = useRef(0)
  const openTimer = useRef(0)
  const location = useLocation()

  useEffect(() => {
    setOpenIndex(null)
    setMobileOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    window.clearTimeout(closeTimer.current)
    window.clearTimeout(openTimer.current)
    if (openIndex === null) {
      setPanelVisible(false)
      closeTimer.current = window.setTimeout(() => setPanelItem(null), 320)
      return undefined
    }
    const item = navigation[openIndex]
    if (item && (item.children || item.groups)) {
      setPanelItem(item)
      openTimer.current = window.setTimeout(() => setPanelVisible(true), 40)
    }
    return () => {
      window.clearTimeout(closeTimer.current)
      window.clearTimeout(openTimer.current)
    }
  }, [openIndex])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > Math.max(120, window.innerHeight - 140))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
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

  const isActive = (item) =>
    item.to === '/' ? location.pathname === '/' : location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)

  const activePanel = panelItem && (panelItem.children || panelItem.groups)

  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        scrolled || panelVisible
          ? 'border-b border-dashed border-ink-900/25 bg-cream-50/95 text-ink-950 backdrop-blur-md'
          : 'border-b border-dashed border-transparent bg-transparent text-cream-50',
      )}
      onMouseLeave={() => setOpenIndex(null)}
    >
      <div className="shell flex h-16 items-center justify-between gap-6 lg:h-24">
        <Logo tone={scrolled || panelVisible ? 'light' : 'dark'} compact className="shrink-0" />

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-7 2xl:gap-9">
            {navigation.map((item, index) => (
              <li key={item.label}>
                <NavItem
                  item={item}
                  index={index}
                  open={openIndex === index}
                  setOpen={setOpenIndex}
                  scrolled={scrolled || panelVisible}
                  active={isActive(item)}
                />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            to="/contact"
            className={cn(
              'link-roll hidden sm:inline-flex',
              scrolled || panelVisible ? 'text-ink-700 hover:text-gold-600' : 'text-cream-100/80 hover:text-cream-50',
            )}
          >
            <span className="link-roll__track">
              <span>Contact</span>
              <span aria-hidden="true">Contact</span>
            </span>
          </Link>
          <Button
            to="/contact?type=sales"
            size="sm"
            variant={scrolled || panelVisible ? 'primary' : 'light'}
            className="hidden sm:inline-flex"
            arrow
          >
            Request a quote
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center transition-colors xl:hidden',
              scrolled || panelVisible ? 'text-ink-900 hover:text-gold-600' : 'text-cream-50 hover:text-gold-400',
            )}
          >
            <Menu aria-hidden="true" className="h-6 w-6" strokeWidth={1.4} />
          </button>
        </div>
      </div>

      <div
        id={openIndex !== null ? `nav-panel-${openIndex}` : undefined}
        className={cn(
          'absolute inset-x-0 top-full hidden origin-top border-b border-dashed border-ink-900/20 bg-cream-50 text-ink-900 shadow-[0_40px_80px_-40px_rgba(16,16,16,0.35)] xl:block',
          panelVisible ? 'nav-panel-in' : 'nav-panel-out',
        )}
        aria-hidden={!panelVisible}
      >
        {activePanel ? (
          <div className="shell py-10">
            {panelItem.groups ? (
              <div className="grid grid-cols-5 gap-x-8 gap-y-10">
                {panelItem.groups.map((group) => (
                  <div key={group.title} className="border-t border-dashed border-ink-900/15 pt-4">
                    <Link
                      to={group.to}
                      className="font-mono text-[0.68rem] uppercase tracking-[0.02em] text-ink-500 transition-colors hover:text-gold-600"
                    >
                      {group.title}
                    </Link>
                    <ul className="mt-4 space-y-1">
                      {group.items.map((child) => (
                        <li key={child.label}>
                          <Link
                            to={child.to}
                            className="group flex items-center justify-between gap-3 py-1 text-[0.9rem] text-ink-800 transition-colors hover:text-gold-600"
                          >
                            {child.label}
                            <span aria-hidden="true" className="text-steel-300 opacity-0 transition-opacity group-hover:opacity-100">
                              →
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-4 border-t border-dashed border-ink-900/15 pt-4">
                  <p className="font-mono text-[0.68rem] uppercase text-ink-500">{panelItem.label}</p>
                  <p className="mt-6 max-w-xs font-display text-[1.5rem] leading-tight text-ink-900">
                    {panelItem.label === 'Solutions'
                      ? 'Start with the application. We will engineer the circuit.'
                      : panelItem.label === 'Industries'
                        ? 'Different materials demand different plant logic.'
                        : 'Capability, documented from drawing to commissioning.'}
                  </p>
                  <Link
                    to={panelItem.to}
                    className="mt-8 inline-flex font-mono text-[0.7rem] uppercase text-gold-600 hover:text-ink-900"
                  >
                    View all {panelItem.label} →
                  </Link>
                </div>
                <ul className="col-span-8 grid grid-cols-2 gap-x-10 border-t border-dashed border-ink-900/15 pt-4">
                  {panelItem.children.map((child) => (
                    <li key={child.label} className="border-b border-dashed border-ink-900/10">
                      <Link
                        to={child.to}
                        className="group flex items-center justify-between gap-4 py-3.5 text-[0.98rem] text-ink-800 transition-colors hover:text-gold-600"
                      >
                        {child.label}
                        <span aria-hidden="true" className="opacity-0 transition-opacity group-hover:opacity-100">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : null}
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}
