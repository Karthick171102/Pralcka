import { Link, useLocation } from 'react-router-dom'
import { Boxes, FileText, MessageCircle, Phone } from 'lucide-react'
import { site } from '../../data/site'
import { cn } from '../../lib/utils'

const actions = [
  { label: 'Call', icon: Phone, href: site.phone.href, external: true },
  { label: 'WhatsApp', icon: MessageCircle, href: site.whatsapp.href, external: true, highlight: true },
  { label: 'Products', icon: Boxes, to: '/products' },
  { label: 'Get Quote', icon: FileText, to: '/contact?type=sales' },
]

export default function MobileActionBar() {
  const location = useLocation()
  const hidden = location.pathname.startsWith('/contact')

  return (
    <nav
      aria-label="Quick actions"
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/95 backdrop-blur-md lg:hidden',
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
                  'flex h-8 w-8 items-center justify-center rounded-full transition-colors',
                  action.highlight ? 'bg-brand-500 text-ink-950' : 'text-steel-300',
                  active && 'text-brand-400',
                )}
              >
                <Icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.9} />
              </span>
              <span className={cn('text-[0.6rem] font-medium tracking-wide', active ? 'text-brand-400' : 'text-steel-300')}>
                {action.label}
              </span>
            </>
          )
          return (
            <li key={action.label} className="safe-bottom">
              {action.external ? (
                <a
                  href={action.href}
                  target={action.href.startsWith('http') ? '_blank' : undefined}
                  rel={action.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="flex flex-col items-center gap-0.5 py-2.5"
                >
                  {content}
                </a>
              ) : (
                <Link to={action.to} className="flex flex-col items-center gap-0.5 py-2.5">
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
