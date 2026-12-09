import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../animations/gsap'
import useReducedMotion from '../hooks/useReducedMotion'

// A thin burgundy bar at the very top showing how far down the page you are.
export default function ScrollProgress() {
  const bar = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(bar.current, { scaleX: 0 }, {
        scaleX: 1, ease: 'none', transformOrigin: '0% 50%',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.2 },
      })
    })
    return () => ctx.revert()
  }, [reduced])

  if (reduced) return null
  return <div ref={bar} aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-0.5 scale-x-0 bg-burgundy" />
}
