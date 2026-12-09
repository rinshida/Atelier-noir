import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { site } from '../data/site'

export default function Seo({ title, description, noindex = false }) {
  const { pathname } = useLocation()
  const fullTitle = title ? `${title} | ${site.shortName}` : `${site.shortName} | Architecture Studio`
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={`${site.url}${pathname}`} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      {noindex && <meta name="robots" content="noindex" />}
    </Helmet>
  )
}
