import { Link } from 'react-router-dom'
import Box from '../components/Box.jsx'
import useTitle from '../components/useTitle.js'
import { formatDate, posts } from '../lib/posts.js'

export default function BlogList() {
  useTitle("Keegan's blog | a place for Keegan's blog")
  return (
    <Box title="Keegan's blog entries">
      {posts.length === 0 ? (
        <p>No entries yet.</p>
      ) : (
        <ul className="entries big">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link to={`/blog/${p.slug}`}>{p.title}</Link>
              <span className="date">{formatDate(p.date)}</span>
              {p.summary && <p className="summary">{p.summary}</p>}
            </li>
          ))}
        </ul>
      )}
      <p className="more"><Link to="/">&laquo; Back to Keegan&apos;s profile</Link></p>
    </Box>
  )
}
