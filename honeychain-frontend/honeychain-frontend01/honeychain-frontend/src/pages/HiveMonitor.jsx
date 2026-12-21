import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { getHiveEnvHistory, getHiveWeightHistory, detectDisease } from '../api.js'

export default function HiveMonitor() {
  const [envData, setEnvData] = useState([])
  const [weightData, setWeightData] = useState([])
  const [file, setFile] = useState(null)
  const [result, setResult] = useState(null)
  const [checking, setChecking] = useState(false)

  useEffect(() => {
    getHiveEnvHistory('HIVE-A1').then(setEnvData)
    getHiveWeightHistory('HIVE-A1').then(setWeightData)
  }, [])

  async function handleCheck() {
    if (!file) return
    setChecking(true)
    const res = await detectDisease(file)
    setResult(res)
    setChecking(false)
  }

  return (
    <div>
      <div className="card">
        <h2>Live Hive Sensors — HIVE-A1 (ESP32 + DHT22 + HX711)</h2>
        <p style={{ color: '#6b4a12', marginBottom: 12 }}>
          This chart shows temperature/humidity data. In demo mode it's simulated; once your
          ESP32 is sending real data to the backend, set <code>USE_REAL_BACKEND = true</code> in{' '}
          <code>src/api.js</code>.
        </p>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={envData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="temp" name="Temp (°C)" stroke="#d98c15" dot={false} />
            <Line type="monotone" dataKey="humidity" name="Humidity (%)" stroke="#3d7dd9" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h2>Hive Weight (Load Cell + HX711)</h2>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={weightData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis label={{ value: 'kg', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Line type="monotone" dataKey="weight" stroke="#a5590a" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h2>AI Disease Risk Check</h2>
        <p style={{ color: '#6b4a12', marginBottom: 12 }}>
          Upload a photo of the hive/bees to get an AI-based disease risk estimate.
        </p>
        <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
        <button onClick={handleCheck} disabled={!file || checking}>
          {checking ? 'Analyzing...' : 'Check Disease Risk'}
        </button>

        {result && (
          <div style={{ marginTop: 12 }}>
            <span
              className={`badge ${
                result.risk === 'High' ? 'danger' : result.risk === 'Moderate' ? 'warn' : 'ok'
              }`}
            >
              Risk: {result.risk}
            </span>
            <p style={{ marginTop: 8, color: '#6b4a12' }}>{result.note}</p>
          </div>
        )}
      </div>
    </div>
  )
}
