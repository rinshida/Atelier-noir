import { useEffect, useState } from 'react'

const query = '(prefers-reduced-motion: reduce)'

// True when the visitor's system asks for less motion. We then skip smooth scrolling and scroll animations.
export default function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}
