import { resolveImage } from '../utils/images'

// Shows the real image if the file exists, otherwise a labelled placeholder.
// The fixed aspect ratio reserves space so the page never jumps when images load.
export default function ImageSlot({ file, alt = '', label, ratio = 'aspect-[4/5]', className = '' }) {
  const src = resolveImage(file)
  if (src) {
    return (
      <div className={`${ratio} overflow-hidden bg-mist ${className}`}>
        <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </div>
    )
  }
  return (
    <div role="img" aria-label={alt || label} className={`relative ${ratio} overflow-hidden border border-border bg-mist ${className}`}>
      <svg className="absolute inset-0 h-full w-full text-border" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 p-4 text-xs text-muted">
        <p className="text-ink">{label}</p>
        {file && <p className="mt-1 break-all">{file}</p>}
      </div>
    </div>
  )
}
