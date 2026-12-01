import { useEffect, useRef } from 'react'

/**
 * Animated, pointer-reactive backdrop used behind every hero.
 * Pure CSS/SVG so there is no video payload to download; swap in a video
 * layer later if a licensed clip is supplied.
 */
export default function HeroBackdrop() {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return undefined

    const section = node.parentElement
    if (!section) return undefined

    let frame = 0

    const onMove = (event) => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const rect = section.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        node.style.setProperty('--mx', ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3))
        node.style.setProperty('--my', ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3))
      })
    }

    const onLeave = () => {
      node.style.setProperty('--mx', '0')
      node.style.setProperty('--my', '0')
    }

    section.addEventListener('pointermove', onMove, { passive: true })
    section.addEventListener('pointerleave', onLeave)

    return () => {
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="hero-atmosphere pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="hero-atmosphere__grid" />
      <div className="hero-atmosphere__spotlight" />
      <div className="hero-atmosphere__glow hero-atmosphere__glow--a" />
      <div className="hero-atmosphere__glow hero-atmosphere__glow--b" />
      <div className="hero-atmosphere__glow hero-atmosphere__glow--c" />
      <svg
        className="hero-atmosphere__wires"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
      >
        <g fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="1">
          <path d="M-40 168 H 380 l 70 70 H 1240" />
          <path d="M-40 268 H 520 l 50 50 H 1240" />
          <path d="M-40 612 H 300 l 90 -90 H 1240" />
        </g>
        <g
          fill="none"
          stroke="rgba(0,174,239,0.35)"
          strokeWidth="1.4"
          strokeDasharray="5 12"
          className="animate-flow-slow"
        >
          <path d="M-40 168 H 380 l 70 70 H 1240" />
          <path d="M-40 612 H 300 l 90 -90 H 1240" />
        </g>
      </svg>
      <div className="hero-atmosphere__scan" />
      <div className="hero-atmosphere__vignette" />
    </div>
  )
}
