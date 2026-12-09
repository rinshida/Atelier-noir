import { clients } from '../data/clients'
import Reveal from '../components/Reveal'

export default function Clients() {
  return (
    <section aria-labelledby="clients-title" className="section-y border-t border-border">
      <div className="container-x">
        <h2 id="clients-title" className="font-display text-3xl font-light">Clients and partners</h2>
        <p className="mt-2 text-sm text-muted">Sample organizations shown for portfolio layout demonstration.</p>
        <Reveal as="ul" y={12} stagger={0.06} className="mt-10 grid grid-cols-2 border-l border-t border-border md:grid-cols-4">
          {clients.map((c) => (
            <li key={c} data-reveal className="flex h-28 items-center justify-center border-b border-r border-border px-4 text-center text-muted">{c}</li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
