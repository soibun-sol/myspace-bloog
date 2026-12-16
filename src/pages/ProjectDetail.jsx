import { Link, useParams } from 'react-router-dom'
import Box from '../components/Box.jsx'
import useTitle from '../components/useTitle.js'
import { projects } from '../data/projects.js'
import NotFound from './NotFound.jsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  useTitle(project ? `${project.name} | a place for Keegan's blog` : "Error | a place for Keegan's blog")
  if (!project) return <NotFound />
  return (
    <>
      <p className="back"><Link to="/projects">&laquo; Back to Keegan&apos;s projects</Link></p>
      <Box title={project.name}>
        <p><strong>Status:</strong> {project.status}</p>
        <p className="summary">{project.summary}</p>
        {project.description.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </Box>
    </>
  )
}
