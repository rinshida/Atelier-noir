import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import SceneErrorBoundary from '../three/SceneErrorBoundary'

// Three.js is large, so this chunk is only downloaded when 3D is actually going to be used.
const ConstructionCanvas = lazy(() => import('../three/ConstructionCanvas'))

export default function ConstructionScene({ onFail }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)

  // Pause rendering while the hero is off screen to save battery and GPU
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} role="img" aria-label="3D model of a building being constructed as you scroll" className="absolute inset-0">
      <SceneErrorBoundary onError={onFail} fallback={null}>
        <Suspense fallback={null}>
          <ConstructionCanvas active={visible} />
        </Suspense>
      </SceneErrorBoundary>
    </div>
  )
}
