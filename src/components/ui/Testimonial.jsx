import { CheckCircle2, Quote } from 'lucide-react'
import Badge from '../ui/Badge'
import { cn } from '../../lib/utils'

/**
 * Customer testimonial component.
 *
 * Testimonials are gated behind the `approved` flag. Never pass an unapproved
 * quotation: the component renders a neutral proof record instead, so a draft
 * site cannot accidentally publish invented customer evidence.
 */
export default function Testimonial({
  quote,
  name,
  role,
  company,
  machine,
  location,
  approved = false,
  className,
}) {
  if (!approved || !quote) {
    return (
      <figure
        className={cn(
          'flex h-full flex-col justify-between border border-dashed border-ink-900/20 bg-white/60 p-6',
          className,
        )}
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-steel-500">
              Proof record
            </span>
            <Badge tone="pending" dot>
              Awaiting approval
            </Badge>
          </div>
          <p className="mt-5 text-[0.88rem] leading-7 text-steel-500">
            A customer statement will appear here once written approval and the associated machine,
            site and outcome data have been verified.
          </p>
        </div>
        <figcaption className="mt-6 border-t border-ink-900/10 pt-4 text-[0.75rem] text-steel-500">
          <span className="block font-medium text-ink-800">{company || 'Customer name withheld'}</span>
          <span className="mt-0.5 block">
            {[role, location].filter(Boolean).join(' · ') || 'Role and location to be confirmed'}
          </span>
          <span className="mt-0.5 block font-mono text-[0.6rem] uppercase tracking-[0.1em] text-steel-400">
            {machine || 'Machine to be confirmed'}
          </span>
        </figcaption>
      </figure>
    )
  }

  return (
    <figure className={cn('flex h-full flex-col justify-between border border-ink-900/10 bg-white p-6', className)}>
      <div>
        <Quote aria-hidden="true" className="h-6 w-6 text-brand-500" strokeWidth={1.6} />
        <blockquote className="mt-4 text-[0.95rem] leading-7 text-ink-800">“{quote}”</blockquote>
      </div>
      <figcaption className="mt-6 flex items-start gap-3 border-t border-ink-900/10 pt-4">
        <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={1.9} />
        <div className="text-[0.78rem]">
          <span className="block font-medium text-ink-900">{name}</span>
          <span className="mt-0.5 block text-steel-500">
            {[role, company, location].filter(Boolean).join(' · ')}
          </span>
          {machine ? (
            <span className="mt-1 block font-mono text-[0.6rem] uppercase tracking-[0.1em] text-steel-400">
              {machine}
            </span>
          ) : null}
        </div>
      </figcaption>
    </figure>
  )
}
