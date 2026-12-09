import Seo from '../components/Seo'
import { seo } from '../data/seo'
import { Helmet } from 'react-helmet-async'
import { site } from '../data/site'
import ConstructionHero from '../sections/ConstructionHero'
import AboutIntro from '../sections/AboutIntro'
import Services from '../sections/Services'
import FeaturedProjects from '../sections/FeaturedProjects'
import Process from '../sections/Process'
import Clients from '../sections/Clients'
import ContactCTA from '../sections/ContactCTA'

export default function Home() {
  return (
    <>
      <Seo {...seo.home} />
      {/* Structured data (JSON-LD) tells search engines what this site is. Only facts you have filled in are included. */}
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org', '@type': 'ProfessionalService',
          name: site.shortName, url: site.url, description: seo.home.description, email: site.email,
        })}</script>
      </Helmet>
      <ConstructionHero />
      <AboutIntro />
      <Services />
      <FeaturedProjects />
      <Process />
      <Clients />
      <ContactCTA />
    </>
  )
}
