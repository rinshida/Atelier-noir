import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Loader from '../components/Loader'
import PageTransition from '../components/PageTransition'
import ScrollProgress from '../components/ScrollProgress'
import SmoothScroll from '../animations/SmoothScroll'
import { getLenis } from '../animations/lenis'

// Start every new page at the top (browser back/forward still restore position as normal).
function ScrollToTop() {
  const { pathname } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    // Move keyboard and screen-reader focus to the new page's content (not on the very first load)
    if (first.current) first.current = false
    else document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])
  return null
}

export default function MainLayout() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-burgundy focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <SmoothScroll />
      <ScrollToTop />
      <ScrollProgress />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageTransition>
          <Suspense fallback={<Loader />}><Outlet /></Suspense>
        </PageTransition>
      </main>
      <Footer />
    </>
  )
}
