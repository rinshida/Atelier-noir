import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { constructionProgress } from '../store/constructionProgress'
import { stages } from './stageConfig'

// ANIMATION ONLY. It finds the parts of the model by name (see stageConfig.js) and, every frame,
// reveals them according to the scroll progress (0 to 1) written by the hero's ScrollTrigger.
const WINDOW = 0.45   // how much of a stage each part takes to appear; the rest is the stagger between parts
const RISE = 1.2      // parts without a "grow" setting slide up by this much while fading in
const clamp01 = (v) => Math.min(1, Math.max(0, v))
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

// A named group with several children means "reveal each child one by one". A single mesh, or a group
// marked userData.atomic (Blender custom property), is revealed as one part.
const partsOf = (node) => (node.isMesh || node.userData.atomic || node.children.length <= 1 ? [node] : node.children)

function makeItem(node) {
  const box = new THREE.Box3().setFromObject(node)
  const centre = box.getCenter(new THREE.Vector3())
  const materials = []
  node.traverse((o) => {
    if (!o.isMesh) return
    // Clone materials so fading one part never changes another part that shares the same material
    o.material = Array.isArray(o.material) ? o.material.map((m) => m.clone()) : o.material.clone()
    ;(Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.userData.baseOpacity = m.opacity; materials.push(m) })
  })
  return {
    node, materials, rank: 0, key: [centre.y, centre.x],
    grow: node.userData.grow || null,
    home: { py: node.position.y, sx: node.scale.x, sy: node.scale.y, sz: node.scale.z },
  }
}

function setup(root, s) {
  root.updateWorldMatrix(true, true)
  s.count = root.children.length
  s.buckets = stages.map(() => [])
  const visit = (node) => {
    const i = stages.findIndex((st) => node.name.startsWith(st.prefix))
    if (i >= 0) { partsOf(node).forEach((p) => s.buckets[i].push(makeItem(p))); return }
    node.children.forEach(visit)
  }
  root.children.forEach(visit)
  // Within a stage, parts appear from low to high, then left to right
  s.buckets.forEach((items) => {
    items.sort((a, b) => a.key[0] - b.key[0] || a.key[1] - b.key[1])
    items.forEach((it, i) => { it.rank = items.length > 1 ? i / (items.length - 1) : 0 })
  })
  const total = s.buckets.reduce((n, b) => n + b.length, 0)

  // FALLBACK: a model with no stage-named parts is revealed from the ground up by a moving clipping plane.
  s.mode = s.count > 0 && total === 0 ? 'clip' : 'stages'
  if (s.mode === 'clip') {
    const box = new THREE.Box3().setFromObject(root)
    s.minY = box.min.y; s.maxY = box.max.y
    s.plane = new THREE.Plane(new THREE.Vector3(0, -1, 0), s.minY)
    root.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.clippingPlanes = [s.plane] } })
  }
}

function apply(item, t) {
  const { node, home, grow, materials } = item
  node.visible = t > 0.001
  if (grow === 'y') node.scale.y = home.sy * t
  else if (grow === 'x') node.scale.x = home.sx * t
  else if (grow === 'all') node.scale.set(home.sx * t, home.sy * t, home.sz * t)
  else node.position.y = home.py - (1 - t) * RISE
  const fade = grow ? 1 : clamp01(t * 3)
  materials.forEach((m) => {
    const base = m.userData.baseOpacity
    m.opacity = base * fade
    m.transparent = base < 1 || fade < 1
  })
}

export default function StageController({ children }) {
  const root = useRef(null)
  const state = useRef({ count: -1, buckets: [], mode: 'stages' })

  useFrame(() => {
    const group = root.current
    const s = state.current
    // The model may arrive late (a .glb downloads), so look again whenever the number of children changes
    if (s.count !== group.children.length) setup(group, s)
    const p = constructionProgress.value
    if (s.mode === 'clip') { s.plane.constant = s.minY + (s.maxY - s.minY) * p * 1.02; return }
    stages.forEach((st, i) => {
      const stageProgress = clamp01((p - st.range[0]) / (st.range[1] - st.range[0]))
      s.buckets[i].forEach((it) => apply(it, easeOut(clamp01((stageProgress - it.rank * (1 - WINDOW)) / WINDOW))))
    })
  })

  return <group ref={root}>{children}</group>
}
