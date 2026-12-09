// Runtime project data comes from the backend (GET /api/projects).
// The category list and fictional project entries below mirror backend/models/Project.js and backend/seed/projects.js.
export const categories = ['Residential', 'Commercial', 'Hospitality', 'Interior']

const img = (folder, slug, n) => `${folder}/${slug}-${n}.jpg`
const entry = (folder, slug, rest) => ({
  slug, ...rest,
  coverImage: img(folder, slug, 'cover'),
  gallery: [1, 2, 3].map((n) => img(folder, slug, `0${n}`)),
})

export const projects = [
  entry('residential', 'house-on-the-ridge', {
    title: 'House on the Ridge',
    category: 'Residential',
    location: 'Wayanad, Kerala',
    year: 2024,
    area: '420 sq m (4,520 sq ft)',
    featured: true,
    description: 'A hillside residence organised along a single board-formed concrete spine that frames misty views of the Western Ghats valley.',
    detailedDescription:
      'Set along a sloped laterite ridge in Wayanad, House on the Ridge steps gently with the natural contours of the land to preserve existing shade trees and seasonal rainwater channels. Living, dining, and study spaces unfold along an east-west verandah sheltered by deep cantilevered eaves, while private bedrooms sit tucked into the cooler lower terrace.',
    designConcept:
      'An anchored linear concrete wall shields the home from intense monsoon winds on the western edge and opens every primary room toward morning light and valley mist.',
    materials: ['Board-formed concrete', 'Local laterite stone', 'Reclaimed Burma teak', 'Lime plaster', 'Brushed brass hardware'],
    features: ['Cross-ventilated linear plan', 'Deep monsoon overhangs', 'Rainwater harvesting court', 'Cantilevered valley deck', 'Passive solar orientation'],
  }),
  entry('commercial', 'meridian-offices', {
    title: 'Meridian Offices',
    category: 'Commercial',
    location: 'Kozhikode, Kerala',
    year: 2023,
    area: '2,850 sq m (30,680 sq ft)',
    featured: true,
    description: 'A mid-rise studio and office building with a grounding stone podium, shaded glazed work floors, and an open public courtyard.',
    detailedDescription:
      'Located near the commercial core of Kozhikode, Meridian Offices reimagines the tropical workplace by replacing sealed glass towers with layered shading and shared outdoor relief. A porous ground-level stone base invites visitors into a shaded courtyard and cafe, supporting four flexible, column-free office plates wrapped in rhythmic vertical fins.',
    designConcept:
      'Thermal mass below and calibrated daylight louvers above reduce solar heat gain while keeping workspaces connected to greenery and natural sky light.',
    materials: ['Honed Sadarahalli granite', 'Anodised aluminium louvers', 'Low-iron double glazing', 'Exposed architectural concrete', 'Terrazzo flooring'],
    features: ['Shaded public ground courtyard', 'External solar-shading fins', 'Column-free flexible floor plates', 'Double-height entry atrium', 'Terrace breakout gardens'],
  }),
  entry('hospitality', 'harbour-hotel', {
    title: 'Harbour Hotel',
    category: 'Hospitality',
    location: 'Kochi, Kerala',
    year: 2024,
    area: '3,600 sq m (38,750 sq ft)',
    featured: true,
    description: 'A coastal boutique hotel of terraced volumes, weathered timber screens, and tranquil shared spaces overlooking the Arabian Sea.',
    detailedDescription:
      'Designed around a quiet coastal promenade in Kochi, Harbour Hotel steps back from the shoreline in low, human-scaled terraces that catch sea breezes throughout the day. Guest suites open onto private planted loggias, while dining halls, a library lounge, and a lap pool occupy interconnected pavilions framed by colonnades.',
    designConcept:
      'Terraced massing breaks down the hotel into coastal pavilions, allowing salt air, filtered sunlight, and harbour views to move uninterrupted through the property.',
    materials: ['Salt-resistant laterite masonry', 'Thermally modified ash wood', 'Hand-trowelled lime wash', 'Kota stone paving', 'Woven rattan screens'],
    features: ['Terraced sea-facing suites', 'Breeze-catching central colonnade', 'Shaded courtyard dining pavilion', 'Rooftop horizon deck', 'Acoustic timber baffles'],
  }),
  entry('interiors', 'the-quiet-apartment', {
    title: 'The Quiet Apartment',
    category: 'Interior',
    location: 'Kozhikode, Kerala',
    year: 2022,
    area: '210 sq m (2,260 sq ft)',
    featured: false,
    description: 'A calm coastal apartment interior crafted from warm oak joinery, hand-finished lime plaster, and a restrained monochrome palette.',
    detailedDescription:
      'Occupying a high floor overlooking the Kozhikode coastline, The Quiet Apartment removes non-structural partitions to establish a continuous, sunlit living gallery. Custom millwork conceals storage, service doors, and climate systems cleanly within timber volumes so the home feels uncluttered and serene from morning to dusk.',
    designConcept:
      'Tactile surfaces and concealed architectural joinery replace ornamental clutter, letting shifting daylight across plaster and timber define each room.',
    materials: ['Quarter-sawn white oak', 'Natural lime plaster', 'Honed black granite', 'Linen upholstery', 'Matte blackened steel'],
    features: ['Concealed full-height joinery', 'Continuous acoustic ceiling plane', 'Custom monolithic stone island', 'Filtered glare-free daylighting', 'Integrated recessed lighting'],
  }),
  entry('residential', 'courtyard-villa', {
    title: 'Courtyard Villa',
    category: 'Residential',
    location: 'Thrissur, Kerala',
    year: 2022,
    area: '365 sq m (3,930 sq ft)',
    featured: false,
    description: 'A single-storey family villa organised around a tranquil planted inner courtyard that draws daylight and cool air into every room.',
    detailedDescription:
      'Conceived for multi-generational living in Thrissur, Courtyard Villa turns inward toward a sheltered rain garden framed by deep timber-lined verandahs. Bedrooms, a reading room, and communal kitchen spaces circulate gently around the central court, creating visual connection while preserving acoustic privacy for each wing.',
    designConcept:
      'Drawing on the traditional Kerala nalukettu, the inward-facing courtyard acts as both a climatic cooling lung and the social heart of the house.',
    materials: ['Exposed wire-cut brick', 'Seasoned jackwood rafters', 'Clay Mangalore roof tiles', 'Athangudi cement tiles', 'Natural stone cobbles'],
    features: ['Central planted rain court', 'Single-level barrier-free layout', 'Deep perimeter verandahs', 'Stack-effect natural ventilation', 'Crafted timber skylight clerestory'],
  }),
  entry('commercial', 'atrium-retail-hall', {
    title: 'Atrium Retail Hall',
    category: 'Commercial',
    location: 'Kozhikode, Kerala',
    year: 2021,
    area: '1,920 sq m (20,660 sq ft)',
    featured: false,
    description: 'A contemporary retail and exhibition hall beneath a sculpted timber-and-glass roof that fills the market floor with soft daylight.',
    detailedDescription:
      'Set in a dense urban neighbourhood of Kozhikode, Atrium Retail Hall gathers independent boutiques, a design bookstore, and an exhibition gallery around a generous central hall. A long-span laminated timber truss roof filters harsh midday sun through north-facing clerestories, creating an inviting, climate-comfortable civic interior.',
    designConcept:
      'A civic-scaled timber canopy unifies small retail tenancies under a calm, daylit public hall that feels closer to a museum court than a conventional mall.',
    materials: ['Glued laminated timber trusses', 'Diffused skylight glazing', 'Exposed concrete floor slab', 'Perforated terracotta screens', 'Galvanised steel tie rods'],
    features: ['North-lit clerestory timber roof', 'Modular boutique bays', 'Central public exhibition court', 'Natural night-purge ventilation', 'Low-glare retail track lighting'],
  }),
]
