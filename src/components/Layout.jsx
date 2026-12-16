import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <header className="topnav">
        <div className="topnav-inner">
          <Link to="/" className="topnav-title">
            a place for Keegan&apos;s blog
          </Link>
          <nav className="topnav-links" aria-label="Main">
            <NavLink to="/" end>Home</NavLink>
            <span aria-hidden="true">|</span>
            <NavLink to="/blog">Blog</NavLink>
            <span aria-hidden="true">|</span>
            <NavLink to="/projects">Projects</NavLink>
          </nav>
        </div>
      </header>
      <main className="page">
        <Outlet />
      </main>
      <footer className="footer">
        &copy; 2026 Keegan. Built with React + Vite. Not affiliated with MySpace.
      </footer>
    </>
  )
}
