import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../animations/gsap'
import useReducedMotion from '../hooks/useReducedMotion'

// Opens the image with a clip-path "curtain" when it scrolls into view.
// With `parallax`, the picture also drifts slightly slower than the page while you scroll.
export default function ImageReveal({ children, className = '', parallax = false }) {
  const ref = useRef(null)
  const inner = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current, { clipPath: 'inset(0 0 100% 0)' }, {
        clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'power3.inOut',
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      })
      if (parallax) {
        gsap.fromTo(inner.current, { yPercent: -6, scale: 1.15 }, {
          yPercent: 6, scale: 1.15, ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      }
    }, ref)
    return () => ctx.revert()
  }, [reduced, parallax])

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div ref={inner}>{children}</div>
    </div>
  )
}
