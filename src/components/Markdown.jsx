import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Link } from 'react-router-dom'

// react-markdown's default urlTransform only lets through http, https, irc,
// ircs, mailto, xmpp and relative URLs. We narrow that to http(s), mailto and
// relative paths below, and never enable raw HTML.
const SAFE = /^(https?:|mailto:)/i

function SafeLink({ href, children }) {
  if (!href) return <span>{children}</span>
  if (SAFE.test(href)) {
    const external = /^https?:/i.test(href)
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    ) : (
      <a href={href}>{children}</a>
    )
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//')) {
    return <span>{children}</span>
  }
  if (href.startsWith('/')) return <Link to={href}>{children}</Link>
  return <a href={href}>{children}</a>
}

export default function Markdown({ children }) {
  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ a: SafeLink }}>
        {children}
      </ReactMarkdown>
    </div>
  )
}
