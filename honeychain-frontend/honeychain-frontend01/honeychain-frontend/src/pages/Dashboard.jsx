import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { getBatches, getHiveWeightHistory, predictYield } from '../api.js'

export default function Dashboard() {
  const [batches, setBatches] = useState([])
  const [weightData, setWeightData] = useState([])
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const [b, w, p] = await Promise.all([
        getBatches(),
        getHiveWeightHistory('HIVE-A1'),
        predictYield('HIVE-A1'),
      ])
      setBatches(b)
      setWeightData(w)
      setPrediction(p)
      setLoading(false)
    }
    load()
  }, [])

  const totalKg = batches.reduce((sum, b) => sum + b.quantityKg, 0)
  const verifiedCount = batches.filter((b) => b.status === 'verified').length

  if (loading) return <p>Loading dashboard...</p>

  return (
    <div>
      <div className="stat-row">
        <div className="stat-box">
          <div className="value">{batches.length}</div>
          <div className="label">Total Batches</div>
        </div>
        <div className="stat-box">
          <div className="value">{totalKg.toFixed(1)} kg</div>
          <div className="label">Total Honey Logged</div>
        </div>
        <div className="stat-box">
          <div className="value">{verifiedCount}</div>
          <div className="label">Verified Batches</div>
        </div>
        <div className="stat-box">
          <div className="value">{prediction?.predictedYieldKg} kg</div>
          <div className="label">Predicted Next Yield</div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <h2>Hive Weight Trend — HIVE-A1</h2>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={weightData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis label={{ value: 'kg', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Line type="monotone" dataKey="weight" stroke="#d98c15" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
        {prediction && (
          <p style={{ marginTop: 10, color: '#6b4a12' }}>
            <strong>AI note:</strong> {prediction.note} (confidence {prediction.confidence}%)
          </p>
        )}
      </div>

      <div className="card">
        <h2>Recent Batches</h2>
        <table>
          <thead>
            <tr>
              <th>Batch ID</th>
              <th>Hive</th>
              <th>Beekeeper</th>
              <th>Qty (kg)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {batches.slice(0, 5).map((b) => (
              <tr key={b.batchId}>
                <td>{b.batchId}</td>
                <td>{b.hiveId}</td>
                <td>{b.beekeeper}</td>
                <td>{b.quantityKg}</td>
                <td>
                  <span className={`badge ${b.status === 'verified' ? 'ok' : 'warn'}`}>
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
