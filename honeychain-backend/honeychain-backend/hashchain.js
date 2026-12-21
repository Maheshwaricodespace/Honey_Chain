import { createHash } from 'crypto'

// Simulates a blockchain-style hash chain: each batch's hash depends on its own data
// PLUS the previous batch's hash, so tampering with any past record breaks the chain.
// This is enough to demo "traceability + tamper-evidence" without deploying real blockchain infra.
export function computeHash(batch, prevHash) {
  const payload = JSON.stringify({
    batchId: batch.batchId,
    hiveId: batch.hiveId,
    beekeeper: batch.beekeeper,
    location: batch.location,
    harvestDate: batch.harvestDate,
    quantityKg: batch.quantityKg,
    prevHash,
  })
  return createHash('sha256').update(payload).digest('hex')
}

export function verifyChain(batches) {
  let prevHash = '0'
  for (const b of batches) {
    const expected = computeHash(b, prevHash)
    if (expected !== b.hash) {
      return { valid: false, brokenAt: b.batchId }
    }
    prevHash = b.hash
  }
  return { valid: true }
}
