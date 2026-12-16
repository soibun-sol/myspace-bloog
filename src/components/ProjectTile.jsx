import { Link } from 'react-router-dom'

export default function ProjectTile({ project, index }) {
  return (
    <li className="tile">
      <Link to={`/projects/${project.slug}`} className="tile-art-link" tabIndex={-1} aria-hidden="true">
        <span className={`tile-art c${index % 8}`}>{project.abbr}</span>
      </Link>
      <Link to={`/projects/${project.slug}`} className="tile-name">{project.name}</Link>
    </li>
  )
}
