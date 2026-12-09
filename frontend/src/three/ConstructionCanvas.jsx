import { Canvas } from '@react-three/fiber'
import BuildingModel from './BuildingModel'
import StageController from './StageController'
import CameraRig from './CameraRig'
import EnvironmentLight from './EnvironmentLight'

// The 3D stage: renderer, lights, shadows, reflections, ground, camera rig, and the building wrapped in the stage controller.
// Loaded lazily (see components/ConstructionScene.jsx), so visitors on phones never download Three.js.
export default function ConstructionCanvas({ active }) {
  return (
    <Canvas
      shadows                                   // real-time soft shadows
      frameloop={active ? 'always' : 'never'}   // stop rendering when the hero is off screen
      dpr={[1, 1.75]}                           // limit pixel density to keep it smooth on sharp screens
      camera={{ fov: 35, near: 0.1, far: 120, position: [-9, 3.2, 16] }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => { gl.localClippingEnabled = true }}
    >
      <color attach="background" args={['#0B0B0B']} />
      <fog attach="fog" args={['#0B0B0B', 26, 56]} />

      {/* Reflections and soft fill come from the generated environment; the key light adds sun-like direction and shadows */}
      <EnvironmentLight intensity={0.8} />
      <ambientLight intensity={0.12} />
      <hemisphereLight args={['#ffffff', '#4D0C14', 0.25]} />
      <directionalLight
        position={[8, 14, 10]} intensity={2.4} castShadow
        shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.04}
      >
        <orthographicCamera attach="shadow-camera" args={[-14, 14, 14, -14, 1, 60]} />
      </directionalLight>
      <directionalLight position={[-10, 6, -8]} intensity={0.5} color="#ffd9d9" />

      {/* Ground that catches the building's shadow, with a faint grid on top */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.015, 0]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color="#121212" roughness={0.95} />
      </mesh>
      <gridHelper args={[60, 60, '#2a2a2a', '#181818']} position={[0, -0.01, 0]} />

      <CameraRig />
      <StageController>
        <BuildingModel />
      </StageController>
    </Canvas>
  )
}
