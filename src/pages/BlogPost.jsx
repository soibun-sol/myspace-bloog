import { Link, useParams } from 'react-router-dom'
import Box from '../components/Box.jsx'
import Markdown from '../components/Markdown.jsx'
import useTitle from '../components/useTitle.js'
import { formatDate, getPost } from '../lib/posts.js'
import NotFound from './NotFound.jsx'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  useTitle(post ? `${post.title} | a place for Keegan's blog` : 'Error | a place for Keegan\'s blog')
  if (!post) return <NotFound />
  return (
    <>
      <p className="back"><Link to="/blog">&laquo; Back to Keegan&apos;s blog</Link></p>
      <Box title={post.title}>
        <p className="date">Posted {formatDate(post.date)}</p>
        <Markdown>{post.body}</Markdown>
      </Box>
      <p className="back"><Link to="/blog">&laquo; Back to Keegan&apos;s blog</Link></p>
    </>
  )
}
