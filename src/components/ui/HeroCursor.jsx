import { useEffect, useRef } from 'react'

/**
 * Hero-only custom cursor: a precise cyan dot with a trailing ring.
 * Fine pointers only; never rendered for touch or reduced motion.
 * The hero section gets `hero-cursor-active` so the system cursor is hidden
 * inside the first fold only.
 */
export default function HeroCursor() {
  const wrapRef = useRef(null)
  const ringRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return undefined

    const fine = window.matchMedia('(pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduce.matches) return undefined

    const section = wrap.closest('section')
    if (!section) return undefined

    section.classList.add('hero-cursor-active')

    let targetX = 0
    let targetY = 0
    let ringX = 0
    let ringY = 0
    let frame = 0
    let shown = false

    const moveTo = (node, x, y) => {
      if (node) node.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    const tick = () => {
      frame = 0
      const dx = targetX - ringX
      const dy = targetY - ringY
      ringX += dx * 0.18
      ringY += dy * 0.18
      moveTo(ringRef.current, ringX, ringY)
      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        frame = window.requestAnimationFrame(tick)
      }
    }

    const show = () => {
      if (shown) return
      shown = true
      wrap.classList.add('is-visible')
    }

    const hide = () => {
      shown = false
      wrap.classList.remove('is-visible')
    }

    const onMove = (event) => {
      const rect = section.getBoundingClientRect()
      if (event.clientY < rect.top || event.clientY > rect.bottom) {
        hide()
        return
      }
      targetX = event.clientX
      targetY = event.clientY
      if (!shown) {
        ringX = targetX
        ringY = targetY
        moveTo(ringRef.current, ringX, ringY)
        show()
      }
      moveTo(dotRef.current, targetX, targetY)
      if (!frame) frame = window.requestAnimationFrame(tick)
    }

    const onOver = (event) => {
      const interactive = event.target.closest('a, button, [role="button"], input, select, textarea, summary')
      wrap.classList.toggle('is-active', Boolean(interactive))
    }

    const onLeave = () => hide()
    const onDown = () => wrap.classList.add('is-down')
    const onUp = () => wrap.classList.remove('is-down')

    const onScroll = () => {
      const rect = section.getBoundingClientRect()
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) hide()
    }

    section.addEventListener('pointermove', onMove, { passive: true })
    section.addEventListener('pointerover', onOver, { passive: true })
    section.addEventListener('pointerleave', onLeave)
    section.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('blur', hide)

    return () => {
      section.classList.remove('hero-cursor-active')
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerover', onOver)
      section.removeEventListener('pointerleave', onLeave)
      section.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('blur', hide)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={wrapRef} aria-hidden="true" className="hero-cursor">
      <span ref={ringRef} className="hero-cursor__ring" />
      <span ref={dotRef} className="hero-cursor__dot" />
    </div>
  )
}
