import { gsap } from './gsap'

// THE CORE OF THE HERO.
// A GSAP timeline is a list of animations placed on a time axis. Here the "time" axis is
// the scroll distance, scaled so the whole timeline lasts exactly 1. So a position of 0.40
// means "when the visitor is 40% of the way through the pinned section".
// ScrollTrigger (scrub) moves the timeline's playhead as the visitor scrolls, forwards or backwards.
// Stage ranges (see data/constructionStages.js): 1: 0-0.17, 2: 0.17-0.40, 3: 0.40-0.58, 4: 0.58-0.75, 5: 0.75-0.90, 6: 0.90-1
//
// `root` is the hero section. Parts of the drawing are found by data- attributes (data-col, data-beam...).
// `scrollTrigger` is the ScrollTrigger config, or null when reduced motion shows a finished static building.
export function buildConstructionTimeline(root, scrollTrigger) {
  const q = (selector) => root.querySelectorAll(selector)
  const tl = gsap.timeline({
    defaults: { ease: 'none' },   // 'none' = constant speed, so the drawing follows the scroll exactly
    paused: !scrollTrigger,
    ...(scrollTrigger && { scrollTrigger }),
  })

  // Only the 2D drawing has these parts. In 3D mode the selectors find nothing and are skipped,
  // because the 3D scene is animated by three/StageController.jsx from the same scroll progress.
  const add = (selector, from, to, position) => {
    const found = q(selector)
    if (found.length) tl.fromTo(found, from, to, position)
  }

  // A slow "camera push" across the whole sequence keeps the six stages feeling like one shot.
  add('[data-scene]', { scale: 0.9, svgOrigin: '500 480' }, { scale: 1.08, svgOrigin: '500 480', duration: 1 }, 0)

  // The opening headline fades away as the construction starts.
  tl.to(q('[data-intro]'), { opacity: 0, y: -40, duration: 0.05 }, 0.02)

  // Stage 1: foundation
  add('[data-ground]', { scaleX: 0 }, { scaleX: 1, transformOrigin: '50% 50%', duration: 0.05 }, 0)
  add('[data-axis]', { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 100%', duration: 0.06, stagger: 0.01 }, 0.03)
  add('[data-dim]', { opacity: 0 }, { opacity: 1, duration: 0.04 }, 0.1)
  add('[data-footing]', { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 0%', duration: 0.05, stagger: 0.01 }, 0.08)
  add('[data-slab-base]', { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.05 }, 0.12)

  // Stage 2: structural frame (columns rise, then beams reach across)
  add('[data-col]', { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 100%', duration: 0.13, stagger: 0.012 }, 0.17)
  add('[data-beam]', { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.06, stagger: 0.015 }, 0.28)

  // Stage 3: floors and walls
  add('[data-floor]', { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.06, stagger: 0.015 }, 0.4)
  add('[data-wall]', { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 100%', duration: 0.06, stagger: 0.012 }, 0.46)

  // Stage 4: glass and facade
  add('[data-glass]', { opacity: 0 }, { opacity: 1, duration: 0.06, stagger: 0.005 }, 0.58)
  add('[data-fin]', { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 100%', duration: 0.05, stagger: 0.01 }, 0.68)

  // Stage 5: lighting and landscape
  add('[data-light]', { opacity: 0 }, { opacity: 1, duration: 0.04, stagger: 0.003 }, 0.75)
  add('[data-plaza]', { scaleX: 0 }, { scaleX: 1, transformOrigin: '50% 50%', duration: 0.05 }, 0.8)
  add('[data-tree]', { scale: 0 }, { scale: 1, transformOrigin: '50% 100%', duration: 0.06, stagger: 0.012 }, 0.8)

  // Stage 6: final reveal. autoAlpha also hides the block from keyboard and screen readers until it is visible.
  add('[data-final]', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.06 }, 0.92)

  tl.set({}, {}, 1) // pads the timeline to a total length of exactly 1
  return tl
}
