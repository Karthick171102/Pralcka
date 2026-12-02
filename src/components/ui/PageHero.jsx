import { cn } from '../../lib/utils'
import Breadcrumbs from './Breadcrumbs'
import HeroBackdrop from './HeroBackdrop'
import ScrollCue from './ScrollCue'

export default function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs = [],
  actions,
  meta,
  children,
  className,
  size = 'default',
}) {
  return (
    <section
      className={cn(
        'hero-fold relative isolate flex flex-col overflow-hidden bg-ink-950 text-cream-50',
        className,
      )}
    >
      <HeroBackdrop />
      <div className="shell relative z-10 flex flex-1 flex-col pt-16 sm:pt-24">
        <div className="flex items-start justify-between gap-6 border-t border-dashed border-cream-50/30 pt-3 sm:pt-4">
          {breadcrumbs.length ? (
            <Breadcrumbs items={breadcrumbs} tone="dark" />
          ) : (
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.02em] text-cream-200/60">
              [Pralcka / Madurai]
            </span>
          )}
          <span className="hidden font-mono text-[0.62rem] uppercase tracking-[0.02em] text-cream-200/45 sm:block">
            Since 1985
          </span>
        </div>

        <div
          className={cn(
            'grid flex-1 content-center gap-x-8 gap-y-5 py-4 sm:gap-y-8 sm:py-10 lg:grid-cols-12 lg:py-8',
            size === 'compact' && 'py-4 sm:py-10',
          )}
        >
          <div className="lg:col-span-4 lg:pt-2">
            {eyebrow ? (
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.02em] text-cream-200/70">
                [{eyebrow}]
              </p>
            ) : null}
          </div>
          <div className="lg:col-span-8">
            <h1 className="hero-title max-w-[16ch] text-cream-50">{title}</h1>
            {intro ? (
              <p className="mt-3 max-w-2xl text-[1rem] leading-[1.55] text-cream-100/70 sm:mt-6 sm:leading-[1.6] sm:text-[1.12rem]">
                {intro}
              </p>
            ) : null}
            {actions ? <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 sm:mt-8 sm:gap-y-4">{actions}</div> : null}
            {children}
          </div>
        </div>

        {meta ? (
          <dl className="hidden gap-x-4 gap-y-3 border-t border-dashed border-cream-50/25 py-3 sm:grid sm:grid-cols-3 sm:gap-x-8 sm:gap-y-5 sm:py-5 lg:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[0.55rem] uppercase tracking-[0.02em] text-cream-200/45 sm:text-[0.6rem]">
                  {item.label}
                </dt>
                <dd className="mt-1 font-display text-[0.78rem] leading-tight text-cream-50 sm:mt-1.5 sm:text-[0.98rem]">{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="flex items-end justify-between gap-6 pb-2 pt-2 sm:pb-5">
          <ScrollCue />
          <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.02em] text-cream-200/40 md:block">
            {String(new Date().getFullYear()).slice(0, 4)} / Pralcka Machinery
          </span>
        </div>
      </div>
    </section>
  )
}
