import { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/utils'

/**
 * Initial page loader. Shows once on first mount, then fades away.
 */
export default function PageLoader() {
  const [visible, setVisible] = useState(true)
  const [done, setDone] = useState(false)
  const [progress, setProgress] = useState(0)
  const hideTimer = useRef(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const minDuration = reduce ? 120 : 3000

    const tick = window.setInterval(() => {
      setProgress((value) => {
        const cap = 100
        if (value >= cap) return value
        return Math.min(cap, value + 100 / (minDuration / 80))
      })
    }, 80)

    const finish = window.setTimeout(() => {
      setProgress(100)
      setDone(true)
      hideTimer.current = window.setTimeout(() => setVisible(false), reduce ? 0 : 420)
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
        'page-loader fixed inset-0 z-[100] flex items-center justify-center bg-ink-950',
        visible ? 'page-loader--visible' : 'page-loader--hidden',
      )}
      aria-hidden={!visible}
    >
      <div className="w-full px-5 sm:px-10">
        <div className="relative pt-5">
          <div className="h-px w-full overflow-hidden">
            <div
              className="h-px border-t border-dashed border-cream-50/45 transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-4 h-4 overflow-hidden font-mono text-[0.72rem] uppercase tracking-[0.08em] text-cream-50">
            <span
              className={cn(
                'block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                done ? '-translate-y-4' : 'translate-y-0',
              )}
            >
              <span className="block h-4 leading-4">Loading</span>
              <span className="block h-4 leading-4">Loaded</span>
            </span>
          </div>
        </div>
      </div>

      <span className="sr-only" role="status" aria-live="polite">
        {visible ? 'Loading page' : ''}
      </span>
    </div>
  )
}
