import { useEffect, useRef } from 'react'
import { cn } from '../../lib/utils'

/**
 * Lightweight media parallax. Moves its child slightly against scroll,
 * only while the element is near the viewport. Disabled for reduced motion.
 */
export default function Parallax({ children, className, speed = 0.075 }) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let frame = 0

    const update = () => {
      frame = 0
      const rect = node.getBoundingClientRect()
      if (rect.bottom < -240 || rect.top > window.innerHeight + 240) return
      const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight
      node.style.transform = `translate3d(0, ${(progress * speed * 100).toFixed(3)}px, 0)`
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [speed])

  return (
    <div ref={ref} className={cn('media-parallax', className)}>
      {children}
    </div>
  )
}
