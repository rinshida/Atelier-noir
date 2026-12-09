import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import ImageSlot from '../components/ImageSlot'
import ImageReveal from '../components/ImageReveal'
import NotFound from '../components/NotFound'
import Loader from '../components/Loader'
import ErrorState from '../components/ErrorState'
import ContactCTA from '../sections/ContactCTA'
import { useProject, useProjects } from '../hooks/useProjects'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { data: project, loading, error, reload } = useProject(slug)
  const { data: all } = useProjects() // used only to find the next project

  if (loading) return <><Seo title="Project" description="Loading project." noindex /><div className="pt-40"><Loader /></div></>
  if (error?.status === 404) return <><Seo title="Project not found" description="This project does not exist." noindex /><NotFound message="We could not find that project." /></>
  if (error) return <><Seo title="Project" description="Project could not be loaded." noindex /><div className="container-x pt-40 md:pt-48"><ErrorState error={error} onRetry={reload} /></div></>

  const index = all ? all.findIndex((p) => p.slug === project.slug) : -1
  const next = all && index >= 0 ? all[(index + 1) % all.length] : null

  return (
    <>
      <Seo title={project.title} description={project.description} />
      <article>
        <header className="container-x pt-40 md:pt-48">
          <p className="text-sm text-burgundy">{project.category}</p>
          <h1 className="h-display mt-3">{project.title}</h1>
          <dl className={`mt-10 grid max-w-2xl gap-6 border-t border-border pt-6 text-sm ${project.area ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`}>
            <div><dt className="text-muted">Location</dt><dd className="mt-1">{project.location}</dd></div>
            <div><dt className="text-muted">Year</dt><dd className="mt-1">{project.year}</dd></div>
            <div><dt className="text-muted">Type</dt><dd className="mt-1">{project.category}</dd></div>
            {project.area && <div><dt className="text-muted">Area</dt><dd className="mt-1">{project.area}</dd></div>}
          </dl>
        </header>
        <div className="container-x mt-12">
          <ImageReveal parallax><ImageSlot file={project.coverImage} alt={`${project.title} exterior`} label={`${project.title} cover`} ratio="aspect-[16/9]" /></ImageReveal>
        </div>
        <section aria-label="Project description" className="container-x section-y">
          <p className="font-display text-3xl font-light leading-snug md:max-w-4xl md:text-5xl">{project.description}</p>
          {(project.detailedDescription || project.designConcept) && (
            <div className="mt-12 grid gap-10 border-t border-border pt-10 md:grid-cols-12">
              {project.detailedDescription && (
                <div className="md:col-span-7">
                  <h2 className="text-sm uppercase tracking-widest text-muted">Project overview</h2>
                  <p className="text-lead mt-4">{project.detailedDescription}</p>
                </div>
              )}
              {project.designConcept && (
                <div className="md:col-span-4 md:col-start-9">
                  <h2 className="text-sm uppercase tracking-widest text-muted">Design concept</h2>
                  <p className="mt-4 leading-relaxed text-muted">{project.designConcept}</p>
                </div>
              )}
            </div>
          )}
          {(project.materials?.length > 0 || project.features?.length > 0) && (
            <div className="mt-10 grid gap-10 border-t border-border pt-10 md:grid-cols-12">
              {project.materials?.length > 0 && (
                <div className="md:col-span-7">
                  <h2 className="text-sm uppercase tracking-widest text-muted">Materials</h2>
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink">
                    {project.materials.map((m) => <li key={m}>{m}</li>)}
                  </ul>
                </div>
              )}
              {project.features?.length > 0 && (
                <div className="md:col-span-4 md:col-start-9">
                  <h2 className="text-sm uppercase tracking-widest text-muted">Key features</h2>
                  <ul className="mt-4 space-y-1.5 text-sm text-muted">
                    {project.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
        {project.gallery?.length > 0 && (
          <section aria-label="Project gallery" className="container-x grid gap-6 pb-24 md:grid-cols-2">
            {project.gallery.map((file, i) => {
              const wide = i % 3 === 2 // every third image spans the full width
              return (
                <ImageReveal key={file} className={wide ? 'md:col-span-2' : ''}>
                  <ImageSlot file={file} alt={`${project.title}, view ${i + 1}`} label={`Gallery image ${i + 1}`} ratio={wide ? 'aspect-[16/9]' : 'aspect-[4/5]'} />
                </ImageReveal>
              )
            })}
          </section>
        )}
      </article>
      {next && next.slug !== project.slug && (
        <nav aria-label="Next project" className="border-t border-border">
          <Link to={`/projects/${next.slug}`} className="container-x group block py-16">
            <p className="text-sm text-muted">Next project</p>
            <p className="h-section mt-2 transition-colors group-hover:text-burgundy">{next.title}</p>
          </Link>
        </nav>
      )}
      <ContactCTA />
    </>
  )
}
