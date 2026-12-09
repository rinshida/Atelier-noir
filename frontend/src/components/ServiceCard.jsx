import ImageSlot from './ImageSlot'
import Reveal from './Reveal'

// Editorial row. Title, text and image enter one after another on scroll. The extra detail is shown on hover
// or keyboard focus on desktop, and always visible on small screens where there is no hover.
export default function ServiceCard({ service }) {
  return (
    <Reveal as="article" tabIndex={0} stagger={0.12}
      className="group grid gap-6 border-t border-border py-10 outline-offset-0 md:grid-cols-12 md:py-14">
      <h3 data-reveal className="h-section !text-[clamp(1.75rem,3.5vw,3.25rem)] md:col-span-5">{service.title}</h3>
      <div data-reveal className="md:col-span-4">
        <p className="text-lg text-muted">{service.summary}</p>
        <p className="mt-4 max-h-none overflow-hidden text-sm leading-relaxed text-ink transition-all duration-500 md:max-h-0 md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100 md:group-focus:max-h-40 md:group-focus:opacity-100">
          {service.detail}
        </p>
      </div>
      <div data-reveal className="hidden md:col-span-3 md:block">
        <ImageSlot file={service.file} alt={`${service.title} example`} label={`${service.title} image`} ratio="aspect-[3/2]" className="opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
    </Reveal>
  )
}
