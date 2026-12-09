import { useMemo } from 'react'
import * as THREE from 'three'

// A procedural placeholder building made of simple boxes. It is real 3D, but deliberately abstract:
// think "architectural maquette", not photorealism. Every part is named with a stage prefix
// (see stageConfig.js), exactly like a real model must be.
// Units are roughly metres. The building is 8 wide, 5 deep and 4 floors (8.3 tall).

const FLOOR_H = 2
const LEVELS = [2.3, 4.3, 6.3, 8.3]            // top of each floor slab (the last one is the roof)
const COLS_X = [-4, -2, 0, 2, 4]
const COLS_Z = [-2.5, 2.5]
const BAYS_X = [-3, -1, 1, 3]                  // centres of the four facade bays
const CELL_H = 1.6
const solid = new Set(['1-0', '1-1', '1-2', '1-3', '3-0', '3-1', '0-0']) // facade cells that are walls; the rest are glass
const cellBase = (f) => (f === 0 ? 0.3 : LEVELS[f - 1]) + 0.12

const colors = { concrete: '#8f8a87', footing: '#6f6a67', frame: '#d9d4d0', slab: '#bbb4b0', wall: '#ebe7e5', burgundy: '#800020', glass: '#1b2026', plaza: '#262222' }

// One box. `pivot` decides which point stays still while the part grows:
//  'bottom' = grows upward from its base, 'left' = grows rightward from its left end, 'center' = grows from its middle.
function Part({ name, size, position, color, grow = 'y', pivot = 'bottom', kind = 'standard' }) {
  const [w, h, d] = size
  const geometry = useMemo(() => {
    const g = new THREE.BoxGeometry(w, h, d)
    if (pivot === 'bottom') g.translate(0, h / 2, 0)
    if (pivot === 'left') g.translate(w / 2, 0, 0)
    return g
  }, [w, h, d, pivot])
  return (
    <mesh name={name} position={position} geometry={geometry} userData={{ grow }} castShadow receiveShadow>
      {kind === 'basic' && <meshBasicMaterial color={color} />}
      {kind === 'glass' && <meshStandardMaterial color={color} roughness={0.1} metalness={0.6} transparent opacity={0.55} />}
      {kind === 'standard' && <meshStandardMaterial color={color} roughness={0.85} metalness={0.05} />}
    </mesh>
  )
}

export default function PlaceholderBuilding() {
  const cells = []
  for (let bay = 0; bay < 4; bay++) for (let f = 0; f < 4; f++) cells.push({ bay, f, key: `${bay}-${f}`, x: BAYS_X[bay], y: cellBase(f) })

  return (
    <group>
      {/* Stage 1: foundation */}
      <Part name="s1_foundation_slab" size={[8.8, 0.3, 5.8]} position={[-4.4, 0, 0]} color={colors.concrete} grow="x" pivot="left" />
      {COLS_X.flatMap((x, i) => COLS_Z.map((z, j) => (
        <Part key={`ft${i}${j}`} name={`s1_foundation_footing_${i}_${j}`} size={[0.9, 0.7, 0.9]} position={[x, -0.7, z]} color={colors.footing} />
      )))}

      {/* Stage 2: structural frame */}
      {COLS_X.flatMap((x, i) => COLS_Z.map((z, j) => (
        <Part key={`c${i}${j}`} name={`s2_structure_col_${i}_${j}`} size={[0.28, 8, 0.28]} position={[x, 0.3, z]} color={colors.frame} />
      )))}
      {LEVELS.flatMap((y, k) => COLS_Z.map((z, j) => (
        <Part key={`b${k}${j}`} name={`s2_structure_beam_${k}_${j}`} size={[8.4, 0.24, 0.24]} position={[-4.2, y - 0.12, z]} color={colors.frame} grow="x" pivot="left" />
      )))}

      {/* Stage 3: floor slabs and walls (the burgundy core is the building's one accent) */}
      {LEVELS.map((y, k) => (
        <Part key={`fl${k}`} name={`s3_walls_floor_${k}`} size={[8.4, 0.2, 5.4]} position={[-4.2, y - 0.1, 0]} color={colors.slab} grow="x" pivot="left" />
      ))}
      <Part name="s3_walls_back" size={[8, 8, 0.12]} position={[0, 0.3, -2.44]} color={colors.wall} />
      <Part name="s3_walls_end_left" size={[0.12, 8, 5]} position={[-3.94, 0.3, 0]} color={colors.wall} />
      <Part name="s3_walls_end_right" size={[0.12, 8, 5]} position={[3.94, 0.3, 0]} color={colors.wall} />
      {cells.filter((c) => solid.has(c.key)).map((c) => (
        <Part key={c.key} name={`s3_walls_front_${c.key}`} size={[1.84, CELL_H, 0.14]} position={[c.x, c.y, 2.5]} color={c.bay === 1 ? colors.burgundy : colors.wall} />
      ))}

      {/* Stage 4: glass and facade fins */}
      {cells.filter((c) => !solid.has(c.key)).map((c) => (
        <Part key={c.key} name={`s4_facade_glass_${c.key}`} size={[1.84, CELL_H, 0.06]} position={[c.x, c.y, 2.58]} color={colors.glass} kind="glass" />
      ))}
      {[0, 1, 2].map((i) => (
        <Part key={`fin${i}`} name={`s4_facade_fin_${i}`} size={[0.12, 8, 0.5]} position={[4.6 + i * 0.3, 0.3, 2.65]} color={colors.burgundy} />
      ))}

      {/* Stage 5: lighting, plaza and trees */}
      {cells.filter((c) => !solid.has(c.key) && (c.bay + c.f) % 2 === 0).map((c) => (
        <Part key={c.key} name={`s5_finish_light_${c.key}`} size={[0.9, 0.06, 0.3]} position={[c.x, c.y + 1.3, 2.2]} color="#ffffff" grow="all" pivot="center" kind="basic" />
      ))}
      <Part name="s5_finish_plaza" size={[15, 0.04, 9]} position={[-7.5, 0, 0.4]} color={colors.plaza} grow="x" pivot="left" />
      {[[-6.2, 4.2], [-7.4, 1.8], [6.9, 4.6], [7.9, 1.9]].map(([x, z], i) => (
        // userData.atomic = "treat this group as ONE part", so the trunk and leaves grow together
        <group key={i} name={`s5_finish_tree_${i}`} position={[x, 0, z]} userData={{ grow: 'all', atomic: true }}>
          <mesh position={[0, 0.7, 0]}><cylinderGeometry args={[0.08, 0.1, 1.4, 8]} /><meshStandardMaterial color="#3a2f2b" roughness={1} /></mesh>
          <mesh position={[0, 2, 0]}><icosahedronGeometry args={[0.9, 1]} /><meshStandardMaterial color="#2f3b31" roughness={1} flatShading /></mesh>
        </group>
      ))}
    </group>
  )
}
