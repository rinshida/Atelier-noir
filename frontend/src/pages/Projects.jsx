import { useState } from 'react'
import Seo from '../components/Seo'
import { seo } from '../data/seo'
import ProjectCard from '../components/ProjectCard'
import Loader from '../components/Loader'
import ErrorState from '../components/ErrorState'
import { useProjects } from '../hooks/useProjects'
import { categories } from '../data/projects'

export default function Projects() {
  const { data, loading, error, reload } = useProjects()
  const [active, setActive] = useState('All')
  const shown = !data ? [] : active === 'All' ? data : data.filter((p) => p.category === active)

  const btn = (name) =>
    `border-b pb-1 text-sm transition-colors ${active === name ? 'border-burgundy text-burgundy' : 'border-transparent text-muted hover:text-ink'}`

  return (
    <>
      <Seo {...seo.projects} />
      <section className="container-x section-y pt-40 md:pt-48">
        <h1 className="h-display">Projects</h1>
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3" role="group" aria-label="Filter projects by category">
          {['All', ...categories].map((c) => (
            <button key={c} type="button" className={btn(c)} aria-pressed={active === c} onClick={() => setActive(c)}>{c}</button>
          ))}
        </div>

        {loading && <Loader />}
        {error && <ErrorState error={error} onRetry={reload} className="mt-16" />}
        {data && <p className="sr-only" role="status">{shown.length} projects shown</p>}
        <div className="mt-16 grid gap-x-8 gap-y-20 md:grid-cols-12">
          {shown.map((p, i) => (
            <ProjectCard key={p.slug} project={p} className={i % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-24'} />
          ))}
        </div>
        {data && shown.length === 0 && <p className="text-lead mt-10">No projects in this category yet.</p>}
      </section>
    </>
  )
}
