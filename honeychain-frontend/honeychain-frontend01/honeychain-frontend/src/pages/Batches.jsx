import { useEffect, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { getBatches } from '../api.js'

export default function Batches() {
  const [batches, setBatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [qrFor, setQrFor] = useState(null)

  useEffect(() => {
    getBatches().then((b) => {
      setBatches(b)
      setLoading(false)
    })
  }, [])

  if (loading) return <p>Loading batches...</p>

  return (
    <div className="card">
      <h2>All Honey Batches</h2>
      <table>
        <thead>
          <tr>
            <th>Batch ID</th>
            <th>Hive</th>
            <th>Beekeeper</th>
            <th>Location</th>
            <th>Harvest Date</th>
            <th>Qty (kg)</th>
            <th>Lab Test</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {batches.map((b) => (
            <tr key={b.batchId}>
              <td>{b.batchId}</td>
              <td>{b.hiveId}</td>
              <td>{b.beekeeper}</td>
              <td>{b.location}</td>
              <td>{b.harvestDate}</td>
              <td>{b.quantityKg}</td>
              <td>{b.labTest}</td>
              <td>
                <span className={`badge ${b.status === 'verified' ? 'ok' : 'warn'}`}>
                  {b.status}
                </span>
              </td>
              <td>
                <button
                  style={{ width: 'auto', padding: '6px 10px' }}
                  onClick={() => setQrFor(qrFor === b.batchId ? null : b.batchId)}
                >
                  {qrFor === b.batchId ? 'Hide QR' : 'Show QR'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {qrFor && (
        <div className="qr-box" style={{ marginTop: 20 }}>
          <QRCodeSVG value={`https://honeychain.app/scan/${qrFor}`} size={180} />
          <p style={{ color: '#6b4a12', fontSize: '0.9rem' }}>
            Print on jar label for batch <strong>{qrFor}</strong> — customers scan this to verify.
          </p>
        </div>
      )}
    </div>
  )
}
