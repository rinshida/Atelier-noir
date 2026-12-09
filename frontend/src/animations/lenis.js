// Holds the single Lenis (smooth scroll) instance so other files can pause it or scroll with it.
let instance = null
export const getLenis = () => instance
export const setLenis = (lenis) => { instance = lenis }
