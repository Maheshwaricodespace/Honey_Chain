import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getBatchById, getBatches } from '../api.js'
import { useAuth } from '../AuthContext.jsx'

export default function CustomerScan() {
  const { batchId } = useParams()
  const { user } = useAuth()
  const [inputId, setInputId] = useState(batchId || '')
  const [batch, setBatch] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [allIds, setAllIds] = useState([])
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    getBatches().then((all) => setAllIds(all.map((b) => b.batchId)))
  }, [])

  useEffect(() => {
    if (batchId) lookup(batchId)
  }, [batchId])

  async function lookup(id) {
    if (!id) return
    setChecked(true)
    setNotFound(false)
    const result = await getBatchById(id)
    if (result) {
      setBatch(result)
    } else {
      setBatch(null)
      setNotFound(true)
    }
  }

  return (
    <div className="app-shell">
      <header className="navbar">
        <h1>🍯 HoneyChain</h1>
        <span style={{ color: 'white' }}>Hi, {user?.name || 'Guest'}</span>
      </header>

      <main className="container" style={{ maxWidth: 480 }}>
        <div className="card">
          <h2>Scan or Enter Batch ID</h2>
          <p style={{ color: '#6b4a12', marginBottom: 12 }}>
            Check the honey jar label for a QR code or batch ID, and verify it's genuine.
          </p>
          <label>Batch ID</label>
          <input
            value={inputId}
            onChange={(e) => setInputId(e.target.value)}
            placeholder="e.g. HC-2026-001"
          />
          <button onClick={() => lookup(inputId)}>Verify</button>

          {allIds.length > 0 && (
            <p style={{ fontSize: '0.85rem', color: '#8a6a30', marginTop: 8 }}>
              Try one of: {allIds.join(', ')}
            </p>
          )}
        </div>

        {checked && notFound && (
          <div className="card" style={{ borderLeft: '4px solid #a52c2c' }}>
            <span className="badge danger">⚠ Not Found</span>
            <p style={{ marginTop: 8, color: '#6b4a12' }}>
              No batch found with that ID. This product may not be genuine — please report it.
            </p>
          </div>
        )}

        {batch && (
          <div className="card">
            <span className={`badge ${batch.status === 'verified' ? 'ok' : 'warn'}`}>
              {batch.status === 'verified' ? '✔ Verified Authentic' : '⏳ Pending Verification'}
            </span>
            <table style={{ marginTop: 12 }}>
              <tbody>
                <tr><th>Origin</th><td>{batch.location}</td></tr>
                <tr><th>Beekeeper</th><td>{batch.beekeeper}</td></tr>
                <tr><th>Harvest Date</th><td>{batch.harvestDate}</td></tr>
                <tr><th>Quantity</th><td>{batch.quantityKg} kg</td></tr>
                <tr><th>Lab Test</th><td>{batch.labTest}</td></tr>
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
