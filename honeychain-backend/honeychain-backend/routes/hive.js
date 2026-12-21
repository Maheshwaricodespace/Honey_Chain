import { Router } from 'express'
import { readDB, writeDB } from '../db.js'

const router = Router()

const MAX_READINGS_PER_HIVE = 200 // keep the file small; older readings get trimmed

function nowTimeLabel() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
}

// POST /api/hive/:hiveId/reading — ESP32 posts here every few minutes
// Body: { temp: number, humidity: number, weight: number }
router.post('/:hiveId/reading', async (req, res) => {
  const { hiveId } = req.params
  const { temp, humidity, weight } = req.body

  if (temp === undefined && humidity === undefined && weight === undefined) {
    return res.status(400).json({ error: 'Provide at least one of temp, humidity, weight' })
  }

  const db = await readDB()
  if (!db.sensorReadings[hiveId]) db.sensorReadings[hiveId] = []

  const reading = {
    time: nowTimeLabel(),
    timestamp: new Date().toISOString(),
    temp: temp !== undefined ? Number(temp) : null,
    humidity: humidity !== undefined ? Number(humidity) : null,
    weight: weight !== undefined ? Number(weight) : null,
  }

  db.sensorReadings[hiveId].push(reading)
  if (db.sensorReadings[hiveId].length > MAX_READINGS_PER_HIVE) {
    db.sensorReadings[hiveId] = db.sensorReadings[hiveId].slice(-MAX_READINGS_PER_HIVE)
  }

  await writeDB(db)
  res.status(201).json(reading)
})

// GET /api/hive/:hiveId/env — temp + humidity history, for the frontend chart
router.get('/:hiveId/env', async (req, res) => {
  const db = await readDB()
  const readings = db.sensorReadings[req.params.hiveId] || []
  res.json(readings.map((r) => ({ time: r.time, temp: r.temp, humidity: r.humidity })))
})

// GET /api/hive/:hiveId/weight — weight-only history, for the frontend chart
router.get('/:hiveId/weight', async (req, res) => {
  const db = await readDB()
  const readings = db.sensorReadings[req.params.hiveId] || []
  res.json(readings.map((r) => ({ time: r.time, weight: r.weight })))
})

// GET /api/hive/:hiveId/latest — most recent single reading (handy for a live status widget)
router.get('/:hiveId/latest', async (req, res) => {
  const db = await readDB()
  const readings = db.sensorReadings[req.params.hiveId] || []
  const latest = readings[readings.length - 1] || null
  res.json(latest)
})

export default router
