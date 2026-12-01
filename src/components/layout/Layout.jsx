import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import MobileActionBar from './MobileActionBar'
import PageLoader from './PageLoader'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    let timer = 0
    let cancelled = false

    const scrollToHash = () => {
      const target = document.getElementById(hash.replace('#', ''))
      if (target) target.scrollIntoView({ behavior, block: 'start' })
      else window.scrollTo(0, 0)
    }

    const waitForLoader = () => {
      if (cancelled) return
      if (document.querySelector('.page-loader--visible')) {
        timer = window.setTimeout(waitForLoader, 120)
        return
      }
      timer = window.setTimeout(scrollToHash, 60)
    }

    if (hash) {
      timer = window.setTimeout(waitForLoader, 60)
    } else {
      window.scrollTo(0, 0)
    }

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [pathname, hash])

  return null
}

export default function Layout() {
  return (
    <div id="top" className="min-h-screen">
      <PageLoader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-brand-500 focus:px-4 focus:py-2.5 focus:font-medium focus:text-ink-950"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  )
}
