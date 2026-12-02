import { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/utils'

/**
 * Initial page loader. Shows once on first mount, then fades away.
 */
export default function PageLoader() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(10)
  const hideTimer = useRef(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const minDuration = reduce ? 140 : 900

    setProgress(reduce ? 60 : 10)

    const tick = window.setInterval(() => {
      setProgress((value) => {
        const cap = reduce ? 96 : 88
        return value >= cap ? value : Math.min(cap, value + Math.random() * 14 + 4)
      })
    }, 110)

    const finish = window.setTimeout(() => {
      setProgress(100)
      hideTimer.current = window.setTimeout(() => setVisible(false), reduce ? 0 : 320)
    }, minDuration)

    return () => {
      window.clearInterval(tick)
      window.clearTimeout(finish)
      window.clearTimeout(hideTimer.current)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = visible ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [visible])

  return (
    <div
      className={cn(
        'page-loader fixed inset-0 z-[90] flex items-center justify-center bg-cream-50',
        visible ? 'page-loader--visible' : 'page-loader--hidden',
      )}
      aria-hidden={!visible}
    >
      <div className="absolute inset-x-0 top-0 flex h-16 items-center justify-between px-5 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400 sm:px-8">
        <span>[Pralcka]</span>
        <span>Madurai, India</span>
      </div>

      <div className="relative flex w-[min(82vw,360px)] flex-col gap-6">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-display text-[2rem] leading-none tracking-[-0.045em] text-ink-950">
            Pralcka
          </span>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400">
            Loading
          </span>
        </div>
        <div>
          <div className="flex items-center justify-between font-mono text-[0.55rem] uppercase tracking-[0.02em] text-ink-400">
            <span>Engineered crushing</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="mt-2 h-px w-full overflow-hidden bg-ink-900/15">
            <span
              className="page-loader__bar block h-full bg-ink-950"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex h-16 items-center justify-between border-t border-dashed border-ink-900/20 px-5 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400 sm:px-8">
        <span>Since 1985</span>
        <span>Crushing &amp; Screening</span>
      </div>

      <span className="sr-only" role="status" aria-live="polite">
        {visible ? 'Loading page' : ''}
      </span>
    </div>
  )
}
