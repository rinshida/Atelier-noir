import { Fragment, useLayoutEffect, useRef } from 'react'
import { gsap } from '../animations/gsap'
import useReducedMotion from '../hooks/useReducedMotion'

// Each word slides up from behind a mask when the heading scrolls into view.
export default function RevealText({ as: Tag = 'h2', id, className = '', children }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const text = String(children)

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.word-inner', {
        yPercent: 115, duration: 1, ease: 'power3.out', stagger: 0.06,
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [reduced])

  return (
    <Tag ref={ref} id={id} className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="inline-block overflow-hidden py-[0.08em] -my-[0.08em] align-bottom">
            <span className="word-inner inline-block">{word}</span>
          </span>{' '}
        </Fragment>
      ))}
    </Tag>
  )
}
