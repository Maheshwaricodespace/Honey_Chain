import { readFile, writeFile } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, 'data', 'db.json')

const DEFAULT_DB = {
  batches: [
    {
      batchId: 'HC-2026-001',
      hiveId: 'HIVE-A1',
      beekeeper: 'Ramesh Kumar',
      location: 'Nashik, Maharashtra',
      harvestDate: '2026-08-10',
      quantityKg: 42,
      status: 'verified',
      labTest: 'Passed',
      prevHash: '0',
      hash: 'a680cc2b70df05acb4fe367ff5eca731d1c313641ed9b92cc292980868264b53',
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
      prevHash: 'a680cc2b70df05acb4fe367ff5eca731d1c313641ed9b92cc292980868264b53',
      hash: '76dad0db19cc74f14e92197bddd669be131dcead3088483b0e7fb7a8cd077d68',
    },
  ],
  sensorReadings: {
    // hiveId -> array of { time, temp, humidity, weight }
  },
}

export async function readDB() {
  if (!existsSync(DB_PATH)) {
    await writeFile(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2))
    return structuredClone(DEFAULT_DB)
  }
  const raw = await readFile(DB_PATH, 'utf-8')
  try {
    return JSON.parse(raw)
  } catch {
    return structuredClone(DEFAULT_DB)
  }
}

export async function writeDB(data) {
  await writeFile(DB_PATH, JSON.stringify(data, null, 2))
}
