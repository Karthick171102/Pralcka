import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { cn } from '../../lib/utils'

/**
 * Global route loader. Shows on first mount and on every pathname/search
 * change, then fades away once the route content is painted.
 */
export default function PageLoader() {
  const location = useLocation()
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(10)
  const initial = useRef(true)
  const hideTimer = useRef(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const minDuration = reduce ? 140 : initial.current ? 950 : 620
    initial.current = false

    window.clearTimeout(hideTimer.current)
    setVisible(true)
    setProgress(reduce ? 60 : 10)

    const tick = window.setInterval(() => {
      setProgress((value) => {
        const cap = reduce ? 96 : 88
        return value >= cap ? value : Math.min(cap, value + Math.random() * 14 + 4)
      })
    }, 110)

    const finish = window.setTimeout(() => {
      setProgress(100)
      hideTimer.current = window.setTimeout(() => setVisible(false), reduce ? 0 : 280)
    }, minDuration)

    return () => {
      window.clearInterval(tick)
      window.clearTimeout(finish)
      window.clearTimeout(hideTimer.current)
    }
  }, [location.pathname, location.search])

  useEffect(() => {
    document.body.style.overflow = visible ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [visible])

  return (
    <div
      className={cn(
        'page-loader fixed inset-0 z-[90] flex items-center justify-center bg-ink-950',
        visible ? 'page-loader--visible' : 'page-loader--hidden',
      )}
      aria-hidden={!visible}
    >
      <div className="page-loader__grid" aria-hidden="true" />
      <div className="relative flex w-[min(78vw,320px)] flex-col items-center gap-6">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="page-loader__ring absolute inset-0 rounded-full border border-white/10"
          />
          <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
            <circle cx="32" cy="32" r="31" fill="#00AEEF" />
            <path d="M20 14h10v23h16v10H20z" fill="#FFFFFF" />
          </svg>
        </div>
        <div className="w-full">
          <div className="flex items-center justify-between font-mono text-[0.55rem] uppercase tracking-[0.18em] text-steel-500">
            <span>Loading</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="mt-2 h-px w-full overflow-hidden bg-white/10">
            <span
              className="page-loader__bar block h-full bg-brand-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {visible ? 'Loading page' : ''}
      </span>
    </div>
  )
}
