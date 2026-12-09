import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from '../animations/gsap'

// Runs an async function and tracks { data, loading, error }. Call reload() to try again.
// When data arrives the page gets taller, so ScrollTrigger is told to re-measure its scroll positions.
export default function useAsync(fn, deps) {
  const [state, setState] = useState({ data: null, error: null, loading: true })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    setState((s) => ({ ...s, loading: true, error: null }))
    fn()
      .then((data) => {
        if (cancelled) return
        setState({ data, error: null, loading: false })
        requestAnimationFrame(() => ScrollTrigger.refresh())
      })
      .catch((error) => { if (!cancelled) setState({ data: null, error, loading: false }) })
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt])

  const reload = useCallback(() => setAttempt((a) => a + 1), [])
  return { ...state, reload }
}
