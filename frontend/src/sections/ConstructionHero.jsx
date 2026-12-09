import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { gsap } from '../animations/gsap'
import { getLenis } from '../animations/lenis'
import { buildConstructionTimeline } from '../animations/constructionTimeline'
import { constructionStages, stageIndexAt } from '../data/constructionStages'
import { constructionProgress } from '../store/constructionProgress'
import useReducedMotion from '../hooks/useReducedMotion'
import useIsMobile from '../hooks/useIsMobile'
import BuildingDrawing from '../components/BuildingDrawing'
import ConstructionScene from '../components/ConstructionScene'
import FrameSequence from '../components/FrameSequence'
import { desktopFrames, mobileFrames } from '../utils/frames'
import { webglSupported } from '../utils/webgl'
import Button from '../components/Button'

// The pinned, scroll-driven construction story. While the visitor scrolls through ~5 extra screens,
// the section stays fixed on screen and the scroll position drives the building timeline.
// Which part of the video frame stays visible when the screen is a different shape: [horizontal, vertical], 0 to 1.
// [0.5, 0.7] keeps the middle and leans toward the bottom (the ground). Change it to re-frame the footage.
const FRAME_FOCUS = [0.5, 0.7]

export default function ConstructionHero() {
  const sectionRef = useRef(null)
  const triggerRef = useRef(null)
  const segments = useRef([])
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const [stage, setStage] = useState(0)
  const [failed, setFailed] = useState(false)
  const webgl = useMemo(webglSupported, [])
  // Priority: your video frames (if you added them) > 3D model on capable desktops > the lighter 2D drawing
  const frames = mobile && mobileFrames.length ? mobileFrames : desktopFrames
  const useFrames = frames.length > 0
  const use3D = !useFrames && webgl && !mobile && !reduced && !failed

  useLayoutEffect(() => {
    const root = sectionRef.current
    const ctx = gsap.context(() => {
      if (reduced) {
        // Reduced motion: no pinning, no scrubbing. Show the finished building and all six stages as text.
        buildConstructionTimeline(root, null).progress(1)
        gsap.set(root.querySelector('[data-intro]'), { opacity: 1, y: 0 })
        constructionProgress.value = 1
        return
      }
      const update = (p) => {
        constructionProgress.value = p
        setStage(stageIndexAt(p))                   // only re-renders when the stage number changes
        segments.current.forEach((el, i) => {       // progress bars are moved directly, not through React
          if (!el) return
          const [a, b] = constructionStages[i].range
          el.style.transform = `scaleX(${Math.min(1, Math.max(0, (p - a) / (b - a)))})`
        })
      }
      const tl = buildConstructionTimeline(root, {
        trigger: root,
        start: 'top top',
        end: () => `+=${window.innerHeight * (mobile ? 4 : 5)}`, // how long the section stays pinned
        pin: true,
        scrub: 0.6,                                             // playhead trails the scroll slightly for smoothness
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => update(self.progress),
      })
      triggerRef.current = tl.scrollTrigger
    }, sectionRef)
    return () => { ctx.revert(); constructionProgress.value = 0 }
  }, [reduced, mobile, use3D])

  // Clicking a stage in the indicator scrolls to the start of that stage.
  const goTo = (i) => {
    const st = triggerRef.current
    if (!st) return
    const y = st.start + (st.end - st.start) * (constructionStages[i].range[0] + 0.002)
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(y)
    else window.scrollTo({ top: y, behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef} data-hero aria-labelledby="hero-title"
      className={`on-dark relative overflow-hidden bg-ink text-white ${reduced ? 'min-h-screen pb-16' : 'h-screen'}`}
    >
      {/* Headlines: the opening one fades out, the final one fades in at the end */}
      <div className="container-x relative z-10 pt-28 md:pt-32">
        <div data-intro className="max-w-4xl">
          <h1 id="hero-title" className="h-display">From foundation to masterpiece.</h1>
          <p className="mt-5 text-white/70">Scroll to watch the building go up.</p>
        </div>
        <div data-final className={`max-w-3xl ${reduced ? 'mt-12' : 'absolute left-6 top-28 md:left-12 md:top-32'}`}>
          <h2 className="h-section uppercase tracking-wide">We build beyond expectations.</h2>
          <Button to="/projects" variant="light" className="mt-8 uppercase tracking-widest">Explore our projects</Button>
        </div>
      </div>

      {/* The building: your video frames, or a 3D scene, or the 2D drawing as the fallback */}
      {useFrames ? (
        <div className={reduced ? 'relative mt-10 h-[60vh]' : 'absolute inset-0'}>
          <FrameSequence frames={frames} staticFinal={reduced} focus={FRAME_FOCUS} />
          {!reduced && (
            <>
              {/* the footage is bright sky, so: an even dim layer plus gradients keep the white text readable */}
              <div className="pointer-events-none absolute inset-0 z-[4] bg-ink/25" />
              <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-72 bg-gradient-to-b from-ink/85 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-56 bg-gradient-to-t from-ink/90 to-transparent" />
            </>
          )}
        </div>
      ) : use3D ? (
        <>
          <ConstructionScene onFail={() => setFailed(true)} />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-56 bg-gradient-to-b from-ink/80 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-44 bg-gradient-to-t from-ink/80 to-transparent" />
        </>
      ) : (
        <div className={reduced ? 'relative mt-10 h-[55vh]' : 'absolute inset-x-0 bottom-[24%] top-[34%] md:bottom-[18%] md:top-[26%]'}>
          <BuildingDrawing />
        </div>
      )}

      {/* Stage text and progress indicator */}
      {reduced ? (
        <ol className="container-x mt-10 grid gap-6 border-t border-white/20 pt-8 sm:grid-cols-2 lg:grid-cols-3" aria-label="Construction stages">
          {constructionStages.map((s, i) => (
            <li key={s.title}>
              <p className="text-sm text-white/60">{i + 1} / 6</p>
              <h3 className="font-display text-2xl font-light">{s.title}</h3>
              <p className="mt-1 text-white/70">{s.text}</p>
            </li>
          ))}
        </ol>
      ) : (
        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="container-x flex flex-col gap-4 pb-5 md:flex-row md:items-end md:justify-between md:pb-8">
            <div className="max-w-sm">
              <p className="text-sm text-white/60">{stage + 1} / 6</p>
              <h3 className="mt-1 font-display text-3xl font-light">{constructionStages[stage].title}</h3>
              <p className="mt-1 text-white/70">{constructionStages[stage].text}</p>
            </div>
            <nav aria-label="Construction stages" className="md:w-[30rem]">
              <ol className="flex gap-2">
                {constructionStages.map((s, i) => (
                  <li key={s.title} className="flex-1">
                    <button type="button" onClick={() => goTo(i)} aria-current={i === stage ? 'step' : undefined} className="group block w-full py-2 text-left">
                      <span className="block h-0.5 overflow-hidden bg-white/20">
                        <span ref={(el) => (segments.current[i] = el)} className="block h-full origin-left scale-x-0 bg-white" />
                      </span>
                      <span className={`mt-2 hidden text-xs transition-colors group-hover:text-white md:block ${i === stage ? 'text-white' : 'text-white/50'}`}>{s.title}</span>
                      <span className="sr-only md:hidden">{s.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      )}
    </section>
  )
}
