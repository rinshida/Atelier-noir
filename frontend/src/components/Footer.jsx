import { Link } from 'react-router-dom'
import { site, navLinks } from '../data/site'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <Reveal className="container-x grid gap-12 py-16 md:grid-cols-12" y={16} stagger={0.12}>
        <div data-reveal className="md:col-span-5">
          <p className="font-display text-3xl font-light tracking-[0.12em]">{site.name}</p>
          <p className="mt-4 max-w-sm text-white/70">{site.tagline}.</p>
        </div>
        <nav data-reveal aria-label="Footer" className="md:col-span-3">
          <h2 className="text-sm font-semibold">Explore</h2>
          <ul className="mt-4 space-y-2 text-white/70">
            <li><Link className="transition-colors hover:text-white" to="/">Home</Link></li>
            {navLinks.map((l) => <li key={l.to}><Link className="transition-colors hover:text-white" to={l.to}>{l.label}</Link></li>)}
          </ul>
        </nav>
        <div data-reveal className="md:col-span-4">
          <h2 className="text-sm font-semibold">Studio</h2>
          <address className="mt-4 space-y-2 not-italic text-white/70">
            <p>{site.address}</p>
            <p><a className="transition-colors hover:text-white" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p><a className="transition-colors hover:text-white" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></p>
          </address>
          {site.socials.length > 0 && (
            <ul className="mt-6 flex gap-5 text-sm text-white/70">
              {site.socials.map((s) => (
                <li key={s.label}><a className="transition-colors hover:text-white" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
              ))}
            </ul>
          )}
        </div>
      </Reveal>
      <div className="border-t border-white/15">
        <p className="container-x py-5 text-xs text-white/60">&copy; {new Date().getFullYear()} {site.shortName}. Fictional architecture studio portfolio demonstration.</p>
      </div>
    </footer>
  )
}
