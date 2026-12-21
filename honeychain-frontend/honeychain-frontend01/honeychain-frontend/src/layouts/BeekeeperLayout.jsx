import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext.jsx'

export default function BeekeeperLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <header className="navbar">
        <h1>🍯 HoneyChain</h1>
        <nav>
          <NavLink to="/beekeeper" end>Dashboard</NavLink>
          <NavLink to="/beekeeper/batches">Batches</NavLink>
          <NavLink to="/beekeeper/new-batch">Log Batch</NavLink>
          <NavLink to="/beekeeper/hive-monitor">Hive Monitor</NavLink>
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span>{user?.name}</span>
          <button
            onClick={handleLogout}
            style={{ width: 'auto', background: 'rgba(255,255,255,0.2)' }}
          >
            Logout
          </button>
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>
    </div>
  )
}
