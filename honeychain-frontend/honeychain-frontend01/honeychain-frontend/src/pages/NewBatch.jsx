import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createBatch } from '../api.js'

export default function NewBatch() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    hiveId: '',
    beekeeper: '',
    location: '',
    harvestDate: '',
    quantityKg: '',
  })
  const [submitting, setSubmitting] = useState(false)

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    const newBatch = await createBatch({
      ...form,
      quantityKg: parseFloat(form.quantityKg),
    })
    setSubmitting(false)
    navigate(`/verify/${newBatch.batchId}`)
  }

  return (
    <div className="card" style={{ maxWidth: 500 }}>
      <h2>Log a New Honey Batch</h2>
      <form onSubmit={handleSubmit}>
        <label>Hive ID</label>
        <input
          required
          placeholder="e.g. HIVE-A1"
          value={form.hiveId}
          onChange={(e) => update('hiveId', e.target.value)}
        />

        <label>Beekeeper Name</label>
        <input
          required
          placeholder="e.g. Ramesh Kumar"
          value={form.beekeeper}
          onChange={(e) => update('beekeeper', e.target.value)}
        />

        <label>Location</label>
        <input
          required
          placeholder="e.g. Nashik, Maharashtra"
          value={form.location}
          onChange={(e) => update('location', e.target.value)}
        />

        <label>Harvest Date</label>
        <input
          required
          type="date"
          value={form.harvestDate}
          onChange={(e) => update('harvestDate', e.target.value)}
        />

        <label>Quantity (kg)</label>
        <input
          required
          type="number"
          step="0.1"
          placeholder="e.g. 32.5"
          value={form.quantityKg}
          onChange={(e) => update('quantityKg', e.target.value)}
        />

        <button type="submit" disabled={submitting}>
          {submitting ? 'Saving to chain...' : 'Log Batch'}
        </button>
      </form>
    </div>
  )
}
