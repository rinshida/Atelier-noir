import { useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'
import { constructionProgress } from '../store/constructionProgress'

// The camera follows one continuous path as you scroll: it starts far away on the left, orbits slowly
// to the right and rises, ending on a calm three-quarter view. These numbers are the "directing" of the shot.
const PATH = {
  angle: [-0.55, 0.45],   // orbit angle in radians (0 = looking straight at the front)
  radius: [19, 14.5],     // distance from the building
  height: [3.2, 7],       // camera height
  lookAt: [2.6, 6],       // height of the point the camera looks at (higher = building sits lower in the frame)
}
const lerp = MathUtils.lerp
const smooth = (t) => t * t * (3 - 2 * t)

export default function CameraRig() {
  useFrame((state, delta) => {
    const e = smooth(constructionProgress.value)
    const aspectFit = Math.max(1, 1.55 / state.viewport.aspect)   // pull back a little on narrow windows
    const angle = lerp(PATH.angle[0], PATH.angle[1], e)
    const radius = lerp(PATH.radius[0], PATH.radius[1], e) * aspectFit
    const cam = state.camera
    // damp() eases toward the target so the camera glides instead of snapping
    cam.position.x = MathUtils.damp(cam.position.x, Math.sin(angle) * radius, 4, delta)
    cam.position.z = MathUtils.damp(cam.position.z, Math.cos(angle) * radius, 4, delta)
    cam.position.y = MathUtils.damp(cam.position.y, lerp(PATH.height[0], PATH.height[1], e), 4, delta)
    cam.lookAt(0, lerp(PATH.lookAt[0], PATH.lookAt[1], e), 0)
  })
  return null
}
