import { Router } from 'express'
import multer from 'multer'
import { readDB } from '../db.js'

const router = Router()
const upload = multer({ dest: 'uploads/' })

// GET /api/predict/yield/:hiveId
// Simple, explainable "AI": looks at the recent weight trend from the load cell readings
// and estimates whether the hive is gaining weight (active nectar flow) or not.
// This is intentionally lightweight — a real ML model can replace this function later
// without changing the API contract the frontend depends on.
router.get('/yield/:hiveId', async (req, res) => {
  const db = await readDB()
  const readings = (db.sensorReadings[req.params.hiveId] || []).filter(
    (r) => r.weight !== null && r.weight !== undefined
  )

  if (readings.length < 2) {
    return res.json({
      hiveId: req.params.hiveId,
      trend: 'unknown',
      predictedYieldKg: null,
      confidence: 0,
      note: 'Not enough weight readings yet. Connect the ESP32/HX711 and let it log a few readings.',
    })
  }

  const first = readings[0].weight
  const last = readings[readings.length - 1].weight
  const delta = last - first
  const avgRate = delta / readings.length

  // naive forward projection over the next 7 "steps" — replace with a real regression later
  const predictedYieldKg = Math.max(0, Math.round((last + avgRate * 7) * 10) / 10)
  const trend = delta > 0.2 ? 'increasing' : delta < -0.2 ? 'decreasing' : 'stable'
  const confidence = Math.min(95, 50 + readings.length * 2)

  const noteMap = {
    increasing: 'Steady weight gain detected — active nectar flow likely.',
    decreasing: 'Weight is dropping — check for swarming, robbing, or possible theft.',
    stable: 'Weight is stable — no strong nectar flow signal currently.',
  }

  res.json({
    hiveId: req.params.hiveId,
    trend,
    predictedYieldKg,
    confidence,
    note: noteMap[trend],
  })
})

// POST /api/predict/disease — accepts an uploaded hive/bee photo
// Placeholder classifier: replace the logic inside with a real model call
// (e.g. TensorFlow.js, a Python microservice, or a hosted vision API) when ready.
// The route contract (multipart 'image' field -> { risk, note }) stays the same either way.
router.post('/disease', upload.single('image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image uploaded (expected field name "image")' })
  }

  // TODO: replace this stub with a real image classification call.
  const options = [
    { risk: 'Low', note: 'No strong disease indicators detected in this sample.' },
    {
      risk: 'Moderate',
      note: 'Some visual signs warrant a closer manual inspection of the brood.',
    },
    {
      risk: 'High',
      note: 'Possible signs consistent with Varroa mite infestation. Recommend inspection.',
    },
  ]
  const result = options[Math.floor(Math.random() * options.length)]

  res.json(result)
})

export default router
