import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { PMREMGenerator } from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// Realistic glass and stone need something to REFLECT. This builds a soft studio-like "room"
// entirely in code (no image is downloaded) and uses it as the light and reflection source for every material.
export default function EnvironmentLight({ intensity = 0.8 }) {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pmrem = new PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const texture = pmrem.fromScene(room, 0.04).texture
    scene.environment = texture
    scene.environmentIntensity = intensity
    return () => {
      scene.environment = null
      texture.dispose()
      pmrem.dispose()
      room.dispose?.()
    }
  }, [gl, scene, intensity])
  return null
}
