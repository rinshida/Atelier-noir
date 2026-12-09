import { services } from '../data/services'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y">
      <div className="container-x">
        <SectionHeading id="services-title" title="What we do" intro="Four areas of practice, one way of working." className="mb-16" />
        <div className="border-b border-border">
          {services.map((s) => <ServiceCard key={s.title} service={s} />)}
        </div>
      </div>
    </section>
  )
}
