import { Link } from 'react-router-dom'
import ImageSlot from '../components/ImageSlot'
import ImageReveal from '../components/ImageReveal'
import RevealText from '../components/RevealText'

export default function AboutIntro() {
  return (
    <section aria-labelledby="about-intro-title" className="section-y bg-white">
      <div className="container-x grid items-center gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <RevealText as="h2" id="about-intro-title" className="h-section">We design buildings that feel inevitable once they exist.</RevealText>
          <p className="text-lead mt-8">Atelier Noir is an architecture and interior design studio in Kozhikode, Kerala. Guided by a belief in spaces that tell stories, we craft climate-responsive homes, workplaces, and hospitality environments shaped by daylight and honest materials.</p>
          <Link to="/about" className="mt-8 inline-block border-b border-burgundy pb-1 text-burgundy transition-colors hover:text-ink">About the studio</Link>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <ImageReveal parallax>
            <ImageSlot file="studio/about-studio.jpg" alt="The studio at work" label="Studio image" ratio="aspect-[4/5]" />
          </ImageReveal>
        </div>
      </div>
    </section>
  )
}
