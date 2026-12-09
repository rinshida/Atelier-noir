import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../animations/gsap'
import useReducedMotion from '../hooks/useReducedMotion'

// Fades and lifts the children marked with data-reveal, one after another, when scrolled into view.
// If no child is marked, the wrapper itself is animated.
export default function Reveal({ as: Tag = 'div', children, y = 24, stagger = 0.1, ...rest }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const marked = ref.current.querySelectorAll('[data-reveal]')
      gsap.from(marked.length ? marked : ref.current, {
        opacity: 0, y, duration: 0.9, ease: 'power3.out', stagger,
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [reduced, y, stagger])

  return <Tag ref={ref} {...rest}>{children}</Tag>
}
