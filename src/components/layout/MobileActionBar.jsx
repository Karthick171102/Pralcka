import { Link, useLocation } from 'react-router-dom'
import { Boxes, FileText, MessageCircle, Phone } from 'lucide-react'
import { site } from '../../data/site'
import { cn } from '../../lib/utils'

const actions = [
  { label: 'Call', icon: Phone, href: site.phone.href, external: true },
  { label: 'WhatsApp', icon: MessageCircle, href: site.whatsapp.href, external: true, highlight: true },
  { label: 'Products', icon: Boxes, to: '/products' },
  { label: 'Get quote', icon: FileText, to: '/contact?type=sales' },
]

export default function MobileActionBar() {
  const location = useLocation()
  const hidden = location.pathname.startsWith('/contact')

  return (
    <nav
      aria-label="Quick actions"
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-dashed border-ink-900/25 bg-cream-50/95 text-ink-900 backdrop-blur-md lg:hidden',
        hidden && 'hidden',
      )}
    >
      <ul className="grid grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon
          const active = action.to && location.pathname === action.to
          const content = (
            <>
              <span
                className={cn(
                  'flex h-5 items-center justify-center transition-colors',
                  active ? 'text-gold-600' : 'text-ink-700',
                  action.highlight && 'text-gold-700',
                )}
              >
                <Icon aria-hidden="true" className="h-[17px] w-[17px]" strokeWidth={1.6} />
              </span>
              <span
                className={cn(
                  'mt-1 font-mono text-[0.54rem] uppercase leading-none tracking-[0.02em]',
                  active ? 'text-gold-600' : 'text-ink-500',
                )}
              >
                {action.label}
              </span>
            </>
          )
          return (
            <li
              key={action.label}
              className={cn('safe-bottom border-r border-dashed border-ink-900/15 last:border-r-0')}
            >
              {action.external ? (
                <a
                  href={action.href}
                  target={action.href.startsWith('http') ? '_blank' : undefined}
                  rel={action.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="flex flex-col items-center py-2.5"
                >
                  {content}
                </a>
              ) : (
                <Link to={action.to} className="flex flex-col items-center py-2.5">
                  {content}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
