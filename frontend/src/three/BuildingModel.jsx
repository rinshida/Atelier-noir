import { Suspense, useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import PlaceholderBuilding from './PlaceholderBuilding'
import SceneErrorBoundary from './SceneErrorBoundary'

// MODEL LOADING ONLY. This file decides WHICH building to show; it never animates anything.
// If src/assets/models/building.glb exists it is loaded, otherwise the placeholder is shown.
const found = import.meta.glob('../assets/models/building.glb', { eager: true, query: '?url', import: 'default' })
const glbUrl = Object.values(found)[0]

function GlbBuilding({ url }) {
  const { scene } = useGLTF(url) // downloads and parses the .glb file (cached after the first time)
  const model = useMemo(() => {
    const clone = scene.clone(true)
    clone.traverse((o) => {
      if (!o.isMesh) return
      o.receiveShadow = true
      o.castShadow = !o.material.transparent   // clear glass should not cast a dark shadow
    })
    // Normalise: scale to a height of 8 units, centre it, and stand it on the ground (y = 0),
    // so the camera and the placeholder's proportions work for any model.
    const box = new THREE.Box3().setFromObject(clone)
    const size = box.getSize(new THREE.Vector3())
    const centre = box.getCenter(new THREE.Vector3())
    const s = 8 / (size.y || 1)
    clone.scale.setScalar(s)
    clone.position.set(-centre.x * s, -box.min.y * s, -centre.z * s)
    const wrapper = new THREE.Group()
    wrapper.add(clone)
    return wrapper
  }, [scene])
  return <primitive object={model} />
}

export default function BuildingModel() {
  if (!glbUrl) return <PlaceholderBuilding />
  return (
    <SceneErrorBoundary fallback={<PlaceholderBuilding />}>
      <Suspense fallback={null}>
        <GlbBuilding url={glbUrl} />
      </Suspense>
    </SceneErrorBoundary>
  )
}
