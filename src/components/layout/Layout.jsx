import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Header from './Header'
import Footer from './Footer'
import MobileActionBar from './MobileActionBar'
import PageLoader from './PageLoader'
import { cn } from '../../lib/utils'

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    })

    window.__lenis = lenis
    let frame = 0
    const raf = (time) => {
      lenis.raf(time)
      frame = window.requestAnimationFrame(raf)
    }
    frame = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(frame)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = window.__lenis
    let timer = 0
    let cancelled = false

    const scrollToTarget = () => {
      const target = hash ? document.getElementById(hash.replace('#', '')) : null
      if (target) {
        if (lenis) lenis.scrollTo(target, { offset: -96, duration: reduce ? 0 : 1.1 })
        else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      } else if (lenis) {
        lenis.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }
    }

    const waitForLoader = () => {
      if (cancelled) return
      if (document.querySelector('.page-loader--visible')) {
        timer = window.setTimeout(waitForLoader, 120)
        return
      }
      timer = window.setTimeout(scrollToTarget, 40)
    }

    if (hash) timer = window.setTimeout(waitForLoader, 60)
    else scrollToTarget()

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [pathname, hash])

  return null
}

export default function Layout() {
  useSmoothScroll()
  const location = useLocation()
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div id="top" className="min-h-screen bg-paper">
      <PageLoader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink-950 focus:px-4 focus:py-2.5 focus:font-mono focus:text-[0.7rem] focus:uppercase focus:text-cream-50"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <div key={location.pathname} className={cn(!reduce && 'page-enter')}>
          <Outlet />
        </div>
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  )
}
