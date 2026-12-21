import { Router } from 'express'
import { nanoid } from 'nanoid'
import { readDB, writeDB } from '../db.js'
import { computeHash, verifyChain } from '../hashchain.js'

const router = Router()

// GET /api/batches — list all
router.get('/', async (req, res) => {
  const db = await readDB()
  res.json(db.batches)
})

// GET /api/batches/chain/verify — check the whole chain hasn't been tampered with
// (must be defined BEFORE /:batchId so 'chain' isn't treated as a batchId)
router.get('/chain/verify', async (req, res) => {
  const db = await readDB()
  const result = verifyChain(db.batches)
  res.json(result)
})

// GET /api/batches/:batchId — single batch lookup (used by customer scan + beekeeper view)
router.get('/:batchId', async (req, res) => {
  const db = await readDB()
  const batch = db.batches.find((b) => b.batchId === req.params.batchId)
  if (!batch) return res.status(404).json({ error: 'Batch not found' })
  res.json(batch)
})

// POST /api/batches — log a new batch, appended to the hash chain
router.post('/', async (req, res) => {
  const { hiveId, beekeeper, location, harvestDate, quantityKg } = req.body

  if (!hiveId || !beekeeper || !location || !harvestDate || quantityKg === undefined) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  const db = await readDB()
  const year = new Date().getFullYear()
  const batchId = `HC-${year}-${String(db.batches.length + 1).padStart(3, '0')}-${nanoid(4)}`

  const prevHash = db.batches.length > 0 ? db.batches[db.batches.length - 1].hash : '0'
  const newBatch = {
    batchId,
    hiveId,
    beekeeper,
    location,
    harvestDate,
    quantityKg: Number(quantityKg),
    status: 'pending',
    labTest: 'Pending',
    prevHash,
  }
  newBatch.hash = computeHash(newBatch, prevHash)

  db.batches.push(newBatch)
  await writeDB(db)

  res.status(201).json(newBatch)
})

// PATCH /api/batches/:batchId/verify — mark lab test passed + status verified
router.patch('/:batchId/verify', async (req, res) => {
  const db = await readDB()
  const batch = db.batches.find((b) => b.batchId === req.params.batchId)
  if (!batch) return res.status(404).json({ error: 'Batch not found' })

  batch.status = 'verified'
  batch.labTest = 'Passed'
  await writeDB(db)
  res.json(batch)
})

// GET /api/batches-chain/verify — check the whole chain hasn't been tampered with
// (kept for backward compatibility — prefer /api/batches/chain/verify above)

export default router
