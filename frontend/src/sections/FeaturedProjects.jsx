import { useFeaturedProjects } from '../hooks/useProjects'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import Button from '../components/Button'
import Loader from '../components/Loader'
import ErrorState from '../components/ErrorState'

export default function FeaturedProjects() {
  const { data: featured, loading, error, reload } = useFeaturedProjects()
  // Asymmetric editorial layout: each project gets a different width and offset.
  const layout = ['md:col-span-8', 'md:col-span-5 md:col-start-8 md:mt-24', 'md:col-span-7 md:col-start-2']

  return (
    <section aria-labelledby="featured-title" className="section-y border-t border-border">
      <div className="container-x">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="featured-title" title="Selected work" />
          <Button to="/projects" variant="outline">All projects</Button>
        </div>
        {loading && <Loader />}
        {error && <ErrorState error={error} onRetry={reload} />}
        {featured && (
          <div className="grid gap-x-8 gap-y-20 md:grid-cols-12">
            {featured.map((p, i) => <ProjectCard key={p.slug} project={p} className={layout[i % layout.length]} />)}
          </div>
        )}
        {featured?.length === 0 && <p className="text-lead">No featured projects yet.</p>}
      </div>
    </section>
  )
}
