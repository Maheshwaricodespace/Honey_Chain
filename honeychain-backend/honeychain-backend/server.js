import express from 'express'
import cors from 'cors'
import batchesRouter from './routes/batches.js'
import hiveRouter from './routes/hive.js'
import predictRouter from './routes/predict.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors()) // allows the Vite frontend (localhost:5173) to call this API
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'honeychain-backend' })
})

app.use('/api/batches', batchesRouter)
app.use('/api/hive', hiveRouter)
app.use('/api/predict', predictRouter)

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

app.listen(PORT, () => {
  console.log(`HoneyChain backend running at http://localhost:${PORT}`)
})
