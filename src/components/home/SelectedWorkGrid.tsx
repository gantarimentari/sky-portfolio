import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { projects, type Project, type ProjectDiscipline } from '../../data/projects'
import './SelectedWorkGrid.css'

type ProjectFilter = 'all' | ProjectDiscipline

const filters: Array<{ value: ProjectFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'web', label: 'Web Development' },
  { value: 'mobile', label: 'Mobile Development' },
  { value: 'data-ai', label: 'Data & AI' },
]

function ProjectImage({ project }: { project: Project }) {
  if (!project.screenshot) {
    return <div className="selected-work-image-fallback" role="img" aria-label={`Preview for ${project.title}`} />
  }

  return (
    <picture>
      {project.screenshot.webp && (
        <source
          type="image/webp"
          srcSet={`${project.screenshot.webp.small} 720w, ${project.screenshot.webp.large} 1120w`}
          sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 58vw"
        />
      )}
      <img
        src={project.screenshot.src}
        alt={project.screenshot.alt}
        loading="lazy"
        decoding="async"
        width="16"
        height="9"
      />
    </picture>
  )
}

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className="selected-work-project">
      <Link className="selected-work-image-link" to={`/work/${project.slug}`} aria-label={`View ${project.title} case study`}>
        <figure className="selected-work-image">
          <ProjectImage project={project} />
        </figure>
      </Link>

      <div className="selected-work-copy">
        <div className="selected-work-title-row">
          <h3><Link to={`/work/${project.slug}`}>{project.title}</Link></h3>
          <Link className="selected-work-arrow" to={`/work/${project.slug}`} aria-label={`Read ${project.title} case study`}>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <p className="selected-work-role">{project.role}</p>
        <p className="selected-work-summary">{project.summary}</p>

        {project.technologies.length > 0 && (
          <p className="selected-work-technologies">{project.technologies.join(' · ')}</p>
        )}

        {(project.githubUrl || project.liveUrl) && (
          <div className="selected-work-external-links">
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub</a>}
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live site</a>}
          </div>
        )}
      </div>
    </article>
  )
}

export function SelectedWorkGrid() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all')
  const visibleProjects = useMemo(
    () => activeFilter === 'all' ? projects : projects.filter((project) => project.discipline === activeFilter),
    [activeFilter],
  )

  return (
    <section className="selected-work-section" id="selected-work-grid" aria-labelledby="selected-work-grid-title">
      <header className="selected-work-header">
        <h2 id="selected-work-grid-title">Selected work</h2>
        <div className="selected-work-filters" role="group" aria-label="Filter selected work">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={activeFilter === filter.value ? 'is-active' : ''}
              aria-pressed={activeFilter === filter.value}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </header>

      <div className="selected-work-grid" aria-live="polite">
        {visibleProjects.map((project) => <ProjectEntry project={project} key={project.slug} />)}
      </div>
    </section>
  )
}
