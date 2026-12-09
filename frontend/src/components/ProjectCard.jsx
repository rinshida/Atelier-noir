import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ImageSlot from './ImageSlot'
import ImageReveal from './ImageReveal'
import Reveal from './Reveal'

export default function ProjectCard({ project, ratio = 'aspect-[16/10]', className = '' }) {
  return (
    <article className={`group ${className}`}>
      <Link to={`/projects/${project.slug}`} className="block" aria-label={`View project: ${project.title}`}>
        {/* Image opens with a clip reveal; on hover the picture scales up slightly */}
        <ImageReveal>
          <div className="overflow-hidden">
            <div className="transition-transform duration-700 ease-out group-hover:scale-105">
              <ImageSlot file={project.coverImage} alt={`${project.title}, ${project.category.toLowerCase()} project`} label={`${project.title} cover`} ratio={ratio} />
            </div>
          </div>
        </ImageReveal>
        {/* Title and description enter one after another */}
        <Reveal className="mt-5" y={18} stagger={0.12}>
          <div data-reveal className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-3xl font-light">{project.title}</h3>
              <p className="mt-1 text-sm text-muted">{project.category}, {project.year}</p>
            </div>
            <ArrowUpRight className="mt-2 h-5 w-5 shrink-0 text-burgundy transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
          </div>
          <p data-reveal className="mt-3 max-w-[48ch] text-muted">{project.description}</p>
        </Reveal>
      </Link>
    </article>
  )
}
