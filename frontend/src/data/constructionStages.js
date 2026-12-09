// The six stages of the homepage construction story. `range` is the part of the scroll (0 to 1) each stage owns.
// These ranges are set for the construction video (frames 1, 119 and 238 of 238 were checked): the columns are already up in frame 1,
// and the glass facade is half fitted by the middle. Position = frame number / total frames. Adjust them to match your video exactly.
export const constructionStages = [
  { title: 'Foundation', text: 'The site is marked out and the foundations are set.', range: [0, 0.18] },
  { title: 'Structural framework', text: 'Columns rise and beams connect them into a skeleton.', range: [0.18, 0.36] },
  { title: 'Walls and floors', text: 'Floor slabs and walls give the building its volume.', range: [0.36, 0.48] },
  { title: 'Windows and facade', text: 'Glass and cladding turn the structure into architecture.', range: [0.48, 0.78] },
  { title: 'Finishing', text: 'Materials, lighting and landscape complete the setting.', range: [0.78, 0.92] },
  { title: 'Final reveal', text: 'The finished building, ready to be lived in.', range: [0.92, 1] },
]

export function stageIndexAt(progress) {
  let index = 0
  constructionStages.forEach((s, i) => { if (progress >= s.range[0]) index = i })
  return index
}
