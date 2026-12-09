import Button from '../components/Button'
import RevealText from '../components/RevealText'
import Reveal from '../components/Reveal'

export default function ContactCTA() {
  return (
    <section aria-labelledby="cta-title" className="on-dark bg-maroon text-white">
      <div className="container-x section-y">
        <RevealText as="h2" id="cta-title" className="h-section max-w-4xl">Have a site, a brief or just an idea? Let&rsquo;s talk.</RevealText>
        <Reveal className="mt-10" y={16}><Button to="/contact" variant="light">Contact the studio</Button></Reveal>
      </div>
    </section>
  )
}
