import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from '../animations/gsap'

// Each page fades in. We only animate opacity: a moving (transformed) parent would break
// GSAP's pinned hero. There is no exit animation, so browser back/forward stay instant.
export default function PageTransition({ children }) {
  const { pathname } = useLocation()
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => ScrollTrigger.refresh()}
    >
      {children}
    </motion.div>
  )
}
