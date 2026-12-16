import { Link } from 'react-router-dom'
import Box from '../components/Box.jsx'
import ProjectTile from '../components/ProjectTile.jsx'
import useTitle from '../components/useTitle.js'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import { formatDate, posts } from '../lib/posts.js'

function Table({ rows }) {
  return (
    <table className="info">
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k}>
            <th scope="row">{k}:</th>
            <td>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function ProfilePage() {
  useTitle(`${profile.name}'s profile | a place for Keegan's blog`)
  const latest = posts.slice(0, 5)

  return (
    <div className="cols">
      <div className="col col-left">
        <section className="box o1">
          <h1 className="profile-name">{profile.name}</h1>
          <div className="profile-row">
            <img className="profile-photo" src={profile.photo} alt={`${profile.name}'s profile`} width="120" height="120" />
            <div className="profile-meta">
              <p>{profile.tagline}</p>
              <p>{profile.location}</p>
              {profile.online && (
                <p className="online"><span className="dot" aria-hidden="true" />Online now!</p>
              )}
            </div>
          </div>
        </section>

        <Box title={`${profile.name}'s Details`} blue className="o5">
          <Table rows={profile.details} />
        </Box>
        <Box title={`${profile.name}'s Interests`} blue className="o6">
          <Table rows={profile.interests} />
        </Box>
        <Box title={`${profile.name}'s URLs`} className="o7">
          <ul className="plain">
            {profile.urls.map((u) => (
              <li key={u.href}>
                <a href={u.href} target="_blank" rel="noopener noreferrer">{u.label}</a>
              </li>
            ))}
          </ul>
        </Box>
      </div>

      <div className="col col-right">
        <div className="network o1b">
          {profile.name} is in your extended network
        </div>

        <Box title={`${profile.name}'s latest blog entries`} className="o2">
          {latest.length === 0 ? (
            <p>No entries yet.</p>
          ) : (
            <ul className="entries">
              {latest.map((p) => (
                <li key={p.slug}>
                  <Link to={`/blog/${p.slug}`}>{p.title}</Link>
                  <span className="date">{formatDate(p.date)}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="more"><Link to="/blog">(view more)</Link></p>
        </Box>

        <Box title={`${profile.name}'s blurbs`} className="o3">
          <h3 className="blurb-head">About me:</h3>
          <p>{profile.blurbs.aboutMe}</p>
          <h3 className="blurb-head">Who I&apos;d like to meet:</h3>
          <p>{profile.blurbs.wantToMeet}</p>
        </Box>

        <Box title={`${profile.name}'s Top 8 Projects`} className="o4">
          <ul className="top8">
            {projects.slice(0, 8).map((p, i) => (
              <ProjectTile key={p.slug} project={p} index={i} />
            ))}
          </ul>
          <p className="more"><Link to="/projects">(view all projects)</Link></p>
        </Box>
      </div>
    </div>
  )
}
