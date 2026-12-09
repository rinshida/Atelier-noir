// Finds real images by filename. Drop a file into src/assets/images/ using the exact
// name from docs/IMAGE_GUIDE.md and it replaces the placeholder automatically.
const modules = import.meta.glob('../assets/images/**/*.{jpg,jpeg,png,webp,avif,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function resolveImage(file) {
  return file ? modules[`../assets/images/${file}`] : undefined
}
