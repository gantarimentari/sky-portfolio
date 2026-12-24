import { useParams } from 'react-router'
import { ProjectDetailSystem } from '../components/projects/ProjectDetailSystem'
import { getProject, projects } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { NotFound } from './NotFound'

export function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  useDocumentTitle(project ? `${project.title} — Project` : 'Project not found')

  if (!project) return <NotFound />

  const index = projects.indexOf(project)
  const nextProject = projects[(index + 1) % projects.length]

  return <ProjectDetailSystem project={project} nextProject={nextProject} />
}
