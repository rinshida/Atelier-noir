// Finds the construction frames you copied into src/assets/frames/ (desktop) and src/assets/frames-mobile/ (phones, optional).
// Files are sorted by name with numbers compared as numbers, so frame_2 comes before frame_10.
// If the folders are empty, the hero falls back to the 3D model (or the 2D drawing).
const desktop = import.meta.glob('../assets/frames/*.{webp,jpg,jpeg,png,avif}', { eager: true, query: '?url', import: 'default' })
const mobile = import.meta.glob('../assets/frames-mobile/*.{webp,jpg,jpeg,png,avif}', { eager: true, query: '?url', import: 'default' })

const sorted = (files) =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, url]) => url)

export const desktopFrames = sorted(desktop)
export const mobileFrames = sorted(mobile)
