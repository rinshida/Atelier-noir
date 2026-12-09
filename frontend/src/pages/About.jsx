import Seo from '../components/Seo'
import { seo } from '../data/seo'
import ImageSlot from '../components/ImageSlot'
import ImageReveal from '../components/ImageReveal'
import SectionHeading from '../components/SectionHeading'
import ContactCTA from '../sections/ContactCTA'
import { team, values } from '../data/team'

export default function About() {
  return (
    <>
      <Seo {...seo.about} />
      <section className="container-x section-y pt-40 md:pt-48">
        <h1 className="h-display max-w-5xl">A studio built around careful buildings.</h1>
        <p className="text-lead mt-8">Atelier Noir is a fictional architecture and interior design studio based in Kozhikode, Kerala, created for portfolio and learning demonstration. Our practice explores residential, commercial, hospitality, and interior projects rooted in coastal and highland South India.</p>
        <ImageReveal parallax className="mt-16"><ImageSlot file="studio/about-studio.jpg" alt="The studio" label="Studio wide image" ratio="aspect-[16/8]" /></ImageReveal>
      </section>

      <section aria-labelledby="philosophy-title" className="container-x section-y border-t border-border pt-0 md:pt-0">
        <div className="grid gap-12 border-t border-border pt-24 md:grid-cols-12">
          <SectionHeading id="philosophy-title" title="Design philosophy" className="md:col-span-5" />
          <p className="text-lead md:col-span-6 md:col-start-7">We begin by studying light, monsoon shelter, cross-ventilation, and site contours before shaping form. Working with laterite stone, timber, lime plaster, and exposed concrete, we aim for quiet proportions that age gracefully over decades.</p>
        </div>
      </section>

      <section aria-labelledby="mission-title" className="bg-mist section-y">
        <div className="container-x grid gap-12 md:grid-cols-2">
          <div>
            <h2 id="mission-title" className="font-display text-4xl font-light">Mission</h2>
            <p className="text-lead mt-4">To craft spaces that tell stories through disciplined spatial planning, climate sensitivity, and collaborative craft between architects, engineers, and local builders.</p>
          </div>
          <div>
            <h2 className="font-display text-4xl font-light">Vision</h2>
            <p className="text-lead mt-4">A built environment across Kozhikode and Kerala that feels calm, resourceful, and deeply connected to landscape, daylight, and everyday human life.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="container-x section-y">
        <SectionHeading id="values-title" title="How we work" className="mb-12" />
        <ul className="grid border-t border-border md:grid-cols-3">
          {values.map((v) => (
            <li key={v.title} className="border-b border-border py-8 md:border-b-0 md:pr-8">
              <h3 className="font-display text-3xl font-light">{v.title}</h3>
              <p className="mt-3 text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="team-title" className="container-x section-y border-t border-border">
        <SectionHeading id="team-title" title="The team" intro="Fictional demonstration profiles representing the studio’s collaborative practice." className="mb-12" />
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <li key={m.name}>
              <ImageReveal><ImageSlot file={m.file} alt={`Portrait of ${m.name}`} label="Team portrait" ratio="aspect-[3/4]" /></ImageReveal>
              <h3 className="mt-4 font-display text-2xl">{m.name}</h3>
              <p className="text-sm text-muted">{m.role}</p>
              {m.bio && <p className="mt-3 text-sm leading-relaxed text-muted">{m.bio}</p>}
            </li>
          ))}
        </ul>
      </section>
      <ContactCTA />
    </>
  )
}
