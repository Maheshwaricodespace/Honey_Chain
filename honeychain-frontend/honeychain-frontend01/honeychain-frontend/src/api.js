import axios from 'axios'

// Set this to true once your backend (Node/Express) is running.
// While false, the app uses realistic mock data so you can build/demo the UI immediately.
export const USE_REAL_BACKEND = false

const BASE_URL = 'http://localhost:5000/api'

const client = axios.create({ baseURL: BASE_URL })

// ---------- MOCK DATA ----------
function randomWalk(base, points, variance) {
  const arr = []
  let v = base
  for (let i = 0; i < points; i++) {
    v += (Math.random() - 0.5) * variance
    arr.push(Math.round(v * 100) / 100)
  }
  return arr
}

const mockHiveWeights = randomWalk(24, 20, 0.8).map((w, i) => ({
  time: `${9 + i}:00`,
  weight: w,
}))

const mockEnv = randomWalk(32, 20, 2).map((t, i) => ({
  time: `${9 + i}:00`,
  temp: t,
  humidity: Math.round(randomWalk(55, 1, 5)[0]),
}))

const mockBatches = [
  {
    batchId: 'HC-2026-001',
    hiveId: 'HIVE-A1',
    beekeeper: 'Ramesh Kumar',
    location: 'Nashik, Maharashtra',
    harvestDate: '2026-08-10',
    quantityKg: 42,
    status: 'verified',
    labTest: 'Passed',
  },
  {
    batchId: 'HC-2026-002',
    hiveId: 'HIVE-B3',
    beekeeper: 'Sita Devi',
    location: 'Coimbatore, Tamil Nadu',
    harvestDate: '2026-08-15',
    quantityKg: 28,
    status: 'pending',
    labTest: 'Pending',
  },
  {
    batchId: 'HC-2026-003',
    hiveId: 'HIVE-A1',
    beekeeper: 'Ramesh Kumar',
    location: 'Nashik, Maharashtra',
    harvestDate: '2026-08-20',
    quantityKg: 35,
    status: 'verified',
    labTest: 'Passed',
  },
]

// ---------- API FUNCTIONS ----------
// Each function tries the real backend first if USE_REAL_BACKEND is true,
// otherwise returns mock data after a short simulated delay.

const delay = (ms) => new Promise((res) => setTimeout(res, ms))

export async function getHiveWeightHistory(hiveId) {
  if (USE_REAL_BACKEND) {
    const res = await client.get(`/hive/${hiveId}/weight`)
    return res.data
  }
  await delay(300)
  return mockHiveWeights
}

export async function getHiveEnvHistory(hiveId) {
  if (USE_REAL_BACKEND) {
    const res = await client.get(`/hive/${hiveId}/env`)
    return res.data
  }
  await delay(300)
  return mockEnv
}

export async function getBatches() {
  if (USE_REAL_BACKEND) {
    const res = await client.get('/batches')
    return res.data
  }
  await delay(300)
  return mockBatches
}

export async function getBatchById(batchId) {
  if (USE_REAL_BACKEND) {
    const res = await client.get(`/batches/${batchId}`)
    return res.data
  }
  await delay(200)
  return mockBatches.find((b) => b.batchId === batchId) || null
}

export async function createBatch(batch) {
  if (USE_REAL_BACKEND) {
    const res = await client.post('/batches', batch)
    return res.data
  }
  await delay(300)
  const newBatch = {
    ...batch,
    batchId: `HC-2026-${String(mockBatches.length + 1).padStart(3, '0')}`,
    status: 'pending',
    labTest: 'Pending',
  }
  mockBatches.push(newBatch)
  return newBatch
}

export async function predictYield(hiveId) {
  if (USE_REAL_BACKEND) {
    const res = await client.get(`/predict/yield/${hiveId}`)
    return res.data
  }
  await delay(400)
  // Simple mock "prediction" so the UI has something real-feeling to show
  const trendUp = Math.random() > 0.4
  return {
    hiveId,
    trend: trendUp ? 'increasing' : 'stable',
    predictedYieldKg: Math.round((30 + Math.random() * 20) * 10) / 10,
    confidence: Math.round((0.7 + Math.random() * 0.25) * 100),
    note: trendUp
      ? 'Steady weight gain detected — active nectar flow likely.'
      : 'Weight stable — no strong nectar flow signal currently.',
  }
}

export async function detectDisease(imageFile) {
  if (USE_REAL_BACKEND) {
    const formData = new FormData()
    formData.append('image', imageFile)
    const res = await client.post('/predict/disease', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data
  }
  await delay(600)
  const risk = ['Low', 'Moderate', 'High'][Math.floor(Math.random() * 3)]
  return {
    risk,
    note:
      risk === 'High'
        ? 'Possible signs consistent with Varroa mite infestation. Recommend inspection.'
        : 'No strong disease indicators detected in this sample.',
  }
}
