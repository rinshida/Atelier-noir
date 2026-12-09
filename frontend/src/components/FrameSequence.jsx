import { useEffect, useRef, useState } from 'react'
import { gsap } from '../animations/gsap'
import { constructionProgress } from '../store/constructionProgress'

// Plays a pre-rendered video as a stack of still frames, driven by the scroll position.
// Scroll progress 0 shows the first frame, progress 1 shows the last. Scrolling back plays it in reverse.
// `focus` decides which part of the picture stays visible when the screen shape differs from the video's
// shape: [0.5, 0.5] = centre, [0.5, 1] = keep the bottom (the ground), [0.5, 0] = keep the top.
export default function FrameSequence({ frames, staticFinal = false, focus = [0.5, 0.7] }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const [loaded, setLoaded] = useState(0)   // 0 to 1, for the small loading label

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const n = frames.length
    const images = new Array(n)             // decoded frames, filled in as they arrive
    let cancelled = false
    let lastKey = ''

    // Keep the canvas pixel size matched to its on-screen size (capped, to save memory on sharp screens)
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.round(wrap.clientWidth * dpr)
      canvas.height = Math.round(wrap.clientHeight * dpr)
      lastKey = ''
    }

    // If the exact frame has not loaded yet, show the closest one that has
    const nearest = (t) => {
      if (images[t]) return images[t]
      for (let d = 1; d < n; d++) {
        if (images[t - d]) return images[t - d]
        if (images[t + d]) return images[t + d]
      }
      return null
    }

    // Runs on every GSAP tick, but only draws when the frame (or the canvas size) actually changed
    const draw = () => {
      const t = staticFinal ? n - 1 : Math.round(constructionProgress.value * (n - 1))
      const img = nearest(Math.min(n - 1, Math.max(0, t)))
      if (!img) return
      const key = `${img.src}|${canvas.width}x${canvas.height}`
      if (key === lastKey) return
      lastKey = key
      const cw = canvas.width, ch = canvas.height
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)   // "cover": fill the screen, crop the overflow
      const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale
      ctx.drawImage(img, (cw - dw) * focus[0], (ch - dh) * focus[1], dw, dh)
    }

    // Load order: first, last, then every 16th, 8th, 4th, 2nd frame, then the rest.
    // Scrubbing works almost immediately and gets smoother as more frames arrive.
    const order = []
    const seen = new Set()
    const add = (i) => { if (i >= 0 && i < n && !seen.has(i)) { seen.add(i); order.push(i) } }
    add(0); add(n - 1)
    ;[16, 8, 4, 2, 1].forEach((step) => { for (let i = 0; i < n; i += step) add(i) })
    const queue = staticFinal ? [n - 1] : order
    let cursor = 0, done = 0

    const worker = async () => {
      while (!cancelled && cursor < queue.length) {
        const i = queue[cursor++]
        const img = new Image()
        img.decoding = 'async'
        img.src = frames[i]
        try { await img.decode() } catch { /* a broken file is skipped below */ }
        if (cancelled) return
        if (img.naturalWidth > 0) images[i] = img
        done++
        if (done % 4 === 0 || done === queue.length) setLoaded(done / queue.length)
      }
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(wrap)
    gsap.ticker.add(draw)
    Promise.all(Array.from({ length: 6 }, worker))   // load six frames at a time

    return () => {
      cancelled = true
      gsap.ticker.remove(draw)
      observer.disconnect()
    }
  }, [frames, staticFinal, focus])

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <canvas ref={canvasRef} role="img" aria-label="The building being constructed, from foundation to finished facade" className="h-full w-full" />
      {loaded < 1 && (
        <p role="status" className="absolute bottom-28 right-6 z-10 text-xs text-white/60 md:right-12">
          Loading sequence {Math.round(loaded * 100)}%
        </p>
      )}
    </div>
  )
}
