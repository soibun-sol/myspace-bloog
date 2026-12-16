import { Link } from 'react-router-dom'
import Box from '../components/Box.jsx'
import useTitle from '../components/useTitle.js'
import { projects } from '../data/projects.js'

export default function ProjectList() {
  useTitle("Keegan's Top 8 Projects | a place for Keegan's blog")
  return (
    <Box title="Keegan's Top 8 Projects">
      <ol className="projects">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link to={`/projects/${p.slug}`}>{p.name}</Link>
            <span className="status">{p.status}</span>
            <p className="summary">{p.summary}</p>
          </li>
        ))}
      </ol>
    </Box>
  )
}
