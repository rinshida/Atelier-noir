import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { site, navLinks } from '../data/site'
import { getLenis } from '../animations/lenis'
import Button from './Button'

export default function Navbar() {
  const { pathname } = useLocation()
  const toggleRef = useRef(null)
  const [solid, setSolid] = useState(() => pathname !== '/')
  const [open, setOpen] = useState(false)

  // Transparent only while the dark homepage hero is on screen; solid white everywhere else.
  useEffect(() => {
    const check = () => {
      if (pathname !== '/') return setSolid(true)
      const hero = document.querySelector('[data-hero]')
      if (!hero) return // the hero loads lazily; keep the current look until it exists
      // While pinned, GSAP wraps the hero in a "pin-spacer" whose bottom marks the end of the hero.
      const box = hero.parentElement?.classList.contains('pin-spacer') ? hero.parentElement : hero
      setSolid(box.getBoundingClientRect().bottom < 90)
    }
    check()
    const t = setInterval(check, 250) // keep checking until the lazy hero has loaded
    const stop = setTimeout(() => clearInterval(t), 5000)
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => { clearInterval(t); clearTimeout(stop); window.removeEventListener('scroll', check); window.removeEventListener('resize', check) }
  }, [pathname])

  useEffect(() => setOpen(false), [pathname]) // close the menu after navigating

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus() } }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    getLenis()?.stop()
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; getLenis()?.start() }
  }, [open])

  const onDark = !solid && !open

  const link = ({ isActive }) =>
    `relative py-1 text-sm transition-colors duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:transition-transform after:duration-300 ${
      onDark ? 'after:bg-white hover:text-white/70' : 'after:bg-burgundy hover:text-burgundy'
    } ${isActive ? `${onDark ? '' : 'text-burgundy'} after:scale-x-100` : 'after:scale-x-0 hover:after:scale-x-100'}`

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${onDark ? 'on-dark border-transparent bg-transparent text-white' : 'border-border bg-white text-ink'}`}>
      <nav aria-label="Primary" className="container-x flex h-20 items-center justify-between">
        <Link to="/" className="font-display text-xl font-medium tracking-[0.18em]">{site.name}</Link>

        <ul className="hidden items-center gap-10 md:flex">
          {navLinks.map((l) => <li key={l.to}><NavLink to={l.to} className={link}>{l.label}</NavLink></li>)}
          <li><Button to="/contact" variant={onDark ? 'light' : 'primary'} className="!px-5 !py-2.5">Start a project</Button></li>
        </ul>

        <button ref={toggleRef} type="button" className="p-2 md:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-20 h-[calc(100vh-5rem)] bg-white"
          >
            <ul className="container-x space-y-6 pt-10">
              {[{ to: '/', label: 'Home' }, ...navLinks].map((l) => (
                <li key={l.to}><NavLink to={l.to} end className="font-display text-5xl font-light">{l.label}</NavLink></li>
              ))}
              <li className="pt-4"><Button to="/contact">Start a project</Button></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
