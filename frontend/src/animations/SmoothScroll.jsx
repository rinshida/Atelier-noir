import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger } from './gsap'
import { setLenis } from './lenis'
import useReducedMotion from '../hooks/useReducedMotion'

// Lenis makes mouse-wheel scrolling smooth. ScrollTrigger needs to know about every smooth
// scroll step, so we connect the two: Lenis reports scrolling to ScrollTrigger, and GSAP's
// own clock (ticker) drives Lenis. Keyboard, touch and the scroll bar still work normally.
export default function SmoothScroll() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)   // GSAP time is in seconds, Lenis wants milliseconds
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)                      // do not skip frames after a slow frame
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      setLenis(null)
    }
  }, [reduced])

  return null
}
