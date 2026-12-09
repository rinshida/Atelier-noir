// A technical-drawing style elevation of a building, made of simple SVG shapes.
// Every part carries a data- attribute (data-col, data-beam...) so the construction timeline
// (animations/constructionTimeline.js) can grow each group at the right moment of the scroll.
// PHASE 5 replaces this 2D drawing with a real 3D scene driven by the same scroll progress.
const xs = [300, 400, 500, 600, 700]          // column centres
const levels = [108, 198, 288, 378]           // beam heights, top to bottom
const solid = new Set(['1-0', '1-1', '1-2', '1-3', '3-2', '3-3', '0-3']) // cells that are walls, the rest are glass

const cells = []
for (let bay = 0; bay < 4; bay++) {
  for (let k = 0; k < 4; k++) cells.push({ bay, k, x: xs[bay] + 4, y: levels[k] + 14, key: `${bay}-${k}` })
}

const white = '#FFFFFF'

export default function BuildingDrawing() {
  return (
    <svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMax meet" className="h-full w-full" role="img"
      aria-label="Line drawing of a building being constructed as you scroll, from foundation to finished facade">
      <g data-scene>
        {/* Site: ground line, grid axes and dimension line */}
        <rect data-ground x="0" y="480" width="1000" height="1" fill={white} fillOpacity=".6" />
        {xs.map((x) => <rect key={x} data-axis x={x - 0.5} y="60" width="1" height="470" fill={white} fillOpacity=".18" />)}
        <g data-dim fill={white} fillOpacity=".6">
          <rect x="300" y="520" width="400" height="1" />
          <rect x="300" y="514" width="1" height="13" />
          <rect x="700" y="514" width="1" height="13" />
          <text x="500" y="548" textAnchor="middle" fontSize="12">16.0 m structural grid</text>
        </g>

        {/* Stage 1: foundation */}
        {xs.map((x) => <rect key={x} data-footing x={x - 18} y="480" width="36" height="18" fill={white} fillOpacity=".5" />)}
        <rect data-slab-base x="280" y="468" width="440" height="12" fill={white} fillOpacity=".8" />

        {/* Stage 2: columns and beams */}
        {xs.map((x) => <rect key={x} data-col x={x - 4} y="110" width="8" height="358" fill={white} fillOpacity=".9" />)}
        {levels.map((y) => <rect key={y} data-beam x="292" y={y} width="416" height="6" fill={white} fillOpacity=".9" />)}

        {/* Stage 3: floor slabs and walls (the burgundy core is the building's one accent) */}
        {levels.map((y) => <rect key={y} data-floor x="280" y={y + 6} width="440" height="8" fill={white} fillOpacity=".55" />)}
        {cells.filter((c) => solid.has(c.key)).map((c) => (
          <rect key={c.key} data-wall x={c.x} y={c.y} width="92" height="76" fill={c.bay === 1 ? '#800020' : white} fillOpacity={c.bay === 1 ? 1 : 0.16} />
        ))}

        {/* Stage 4: glass panels and vertical fins */}
        {cells.filter((c) => !solid.has(c.key)).map((c) => (
          <rect key={c.key} data-glass x={c.x} y={c.y} width="92" height="76" fill={white} fillOpacity=".08" stroke={white} strokeOpacity=".5" strokeWidth=".8" />
        ))}
        {[0, 1, 2].map((i) => <rect key={i} data-fin x={716 + i * 10} y="108" width="5" height="360" fill="#800020" />)}

        {/* Stage 5: lights, plaza and trees */}
        {cells.filter((c) => !solid.has(c.key) && (c.bay + c.k) % 2 === 0).map((c) => (
          <rect key={c.key} data-light x={c.x + 30} y={c.y + 8} width="32" height="3" fill={white} fillOpacity=".9" />
        ))}
        <rect data-plaza x="120" y="480" width="760" height="6" fill={white} fillOpacity=".25" />
        {[180, 230, 780, 840].map((x) => (
          <g key={x} data-tree>
            <rect x={x - 1} y="452" width="2" height="28" fill={white} fillOpacity=".6" />
            <circle cx={x} cy="430" r="26" fill="none" stroke={white} strokeOpacity=".5" />
          </g>
        ))}
      </g>
    </svg>
  )
}
