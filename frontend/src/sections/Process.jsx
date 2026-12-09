import { process } from '../data/process'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="section-y border-t border-border bg-mist">
      <div className="container-x grid gap-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHeading id="process-title" title="How a project unfolds" intro="Six stages, from the first conversation to handover." className="md:sticky md:top-32" />
        </div>
        <ol className="md:col-span-8">
          {process.map((s, i) => (
            <Reveal as="li" key={s.title} stagger={0.1} className="grid grid-cols-[3rem_1fr] gap-6 border-t border-border py-8 first:border-t-0 first:pt-0">
              <span data-reveal className="font-display text-3xl text-burgundy">{i + 1}</span>
              <div data-reveal>
                <h3 className="font-display text-3xl font-light">{s.title}</h3>
                <p className="mt-2 max-w-[52ch] text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
