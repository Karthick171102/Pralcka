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
  aside,
  meta,
  children,
  className,
  size = 'default',
}) {
  return (
    <section
      className={cn(
        'relative isolate flex min-h-[calc(100svh_-_72px)] flex-col overflow-hidden bg-ink-950 text-white lg:min-h-[calc(100svh_-_108px)]',
        className,
      )}
    >
      <HeroBackdrop />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div
        className={cn(
          'shell relative z-10 flex flex-1 flex-col justify-center',
          size === 'compact' ? 'py-10 sm:py-12' : 'py-12 sm:py-16 lg:py-20',
        )}
      >
        {breadcrumbs.length ? <Breadcrumbs items={breadcrumbs} tone="dark" /> : null}
        <div
          className={cn(
            'mt-8 grid items-center gap-10',
            aside ? 'lg:grid-cols-12 lg:gap-12' : '',
          )}
        >
          <div className={aside ? 'lg:col-span-7' : 'max-w-4xl'}>
            {eyebrow ? (
              <div className="mb-5 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-7 bg-brand-500" />
                <span className="eyebrow-dark">{eyebrow}</span>
              </div>
            ) : null}
            <h1 className="display-1 text-white">{title}</h1>
            {intro ? (
              <p className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-steel-300 sm:text-lg sm:leading-8">
                {intro}
              </p>
            ) : null}
            {actions ? <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div> : null}
            {meta ? (
              <dl className="mt-9 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-3">
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt className="tech-label text-steel-500">{item.label}</dt>
                    <dd className="mt-1 font-display text-[1.05rem] font-medium text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {children}
          </div>
          {aside ? <div className="hidden lg:col-span-5 lg:block">{aside}</div> : null}
        </div>
      </div>
      <ScrollCue />
    </section>
  )
}
