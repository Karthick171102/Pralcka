import { useEffect, useRef, useState } from 'react'
import HeroCursor from './HeroCursor'

const VIDEO_SRC = '/media/hero-plant.mp4'
const POSTER_SRC = '/media/hero-plant-poster.jpg'

/**
 * Full-bleed background footage for the first fold.
 * A silent, looping clip of a working crushing and screening plant, dimmed
 * with brand scrims so hero copy stays legible. Poster-first, so the first
 * paint never waits on the video.
 */
export default function HeroBackdrop() {
  const videoRef = useRef(null)
  const [reduceMotion, setReduceMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event) => setReduceMotion(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    if (reduceMotion) {
      video.pause()
      return undefined
    }

    const play = () => {
      const attempt = video.play()
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {})
    }

    play()
    video.addEventListener('canplay', play)
    return () => video.removeEventListener('canplay', play)
  }, [reduceMotion])

  return (
    <>
      <div
        aria-hidden="true"
        className="hero-media pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <video
          ref={videoRef}
          className="hero-media__video"
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
          disablePictureInPicture
        />
        <div className="hero-media__scrim" />
        <div className="hero-media__tint" />
      </div>
      <HeroCursor />
    </>
  )
}
