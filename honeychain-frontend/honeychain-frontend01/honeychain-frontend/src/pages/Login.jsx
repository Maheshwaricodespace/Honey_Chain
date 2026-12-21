import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [role, setRole] = useState('beekeeper')
  const [name, setName] = useState('')
  const [hiveId, setHiveId] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    login({ name: name || (role === 'customer' ? 'Guest' : 'Beekeeper'), role, hiveId })
    navigate(role === 'beekeeper' ? '/beekeeper' : '/scan')
  }

  return (
    <div className="app-shell" style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ maxWidth: 420, width: '100%', margin: '40px auto' }}>
        <h1 style={{ marginBottom: 4 }}>🍯 HoneyChain</h1>
        <p style={{ color: '#6b4a12', marginBottom: 20 }}>Sign in to continue</p>

        <form onSubmit={handleSubmit}>
          <label>I am a...</label>
          <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
            <button
              type="button"
              onClick={() => setRole('beekeeper')}
              style={{
                flex: 1,
                background: role === 'beekeeper' ? '#d98c15' : '#f0e0b8',
                color: role === 'beekeeper' ? 'white' : '#6b4a12',
              }}
            >
              🐝 Beekeeper
            </button>
            <button
              type="button"
              onClick={() => setRole('customer')}
              style={{
                flex: 1,
                background: role === 'customer' ? '#d98c15' : '#f0e0b8',
                color: role === 'customer' ? 'white' : '#6b4a12',
              }}
            >
              🛒 Customer
            </button>
          </div>

          <label>Your Name</label>
          <input
            placeholder={role === 'customer' ? 'Optional' : 'e.g. Ramesh Kumar'}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {role === 'beekeeper' && (
            <>
              <label>Your Hive ID</label>
              <input
                placeholder="e.g. HIVE-A1"
                value={hiveId}
                onChange={(e) => setHiveId(e.target.value)}
              />
            </>
          )}

          <button type="submit" style={{ marginTop: 8 }}>
            {role === 'beekeeper' ? 'Enter Beekeeper Dashboard' : 'Scan / Verify Honey'}
          </button>
        </form>

        <p style={{ marginTop: 16, fontSize: '0.8rem', color: '#8a6a30' }}>
          Demo login — no password needed for the prototype. Beekeepers get the full monitoring
          dashboard; Customers get a simple scan-and-verify screen.
        </p>
      </div>
    </div>
  )
}
