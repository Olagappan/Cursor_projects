import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Layout() {
  const { user, isAuthenticated, logout } = useAuth()

  return (
    <>
      <header className="header">
        <div className="headerInner">
          <NavLink to="/" className="brand">
            Blog
          </NavLink>

          <nav className="nav">
            <NavLink to="/" className="navLink">
              Home
            </NavLink>
            {isAuthenticated ? (
              <>
                <NavLink to="/posts" className="navLink">
                  Posts
                </NavLink>
                <NavLink to="/posts/new" className="navLink">
                  New
                </NavLink>
              </>
            ) : null}
          </nav>

          <div className="authArea">
            {isAuthenticated ? (
              <>
                <span className="muted">{user?.email}</span>
                <button className="button buttonSecondary" onClick={logout} type="button">
                  Log out
                </button>
              </>
            ) : (
              <div className="muted">Not signed in</div>
            )}
          </div>
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>
    </>
  )
}

