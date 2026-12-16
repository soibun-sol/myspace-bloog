import { Link } from 'react-router-dom'
import Box from '../components/Box.jsx'
import useTitle from '../components/useTitle.js'

export default function NotFound() {
  useTitle("Error | a place for Keegan's blog")
  return (
    <Box title="Error">
      <p className="error-msg">Sorry! an unexpected error has occurred.</p>
      <p>That page doesn&apos;t exist (or Tom deleted it).</p>
      <p><Link to="/">&laquo; Back to Keegan&apos;s profile</Link></p>
    </Box>
  )
}
