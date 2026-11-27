import type { Spot } from '../types/models'
import { db } from './db'

export type NewSpot = Omit<Spot, 'id' | 'createdAt' | 'updatedAt'>

export async function addSpot(newSpot: NewSpot): Promise<number> {
  const nowMs = Date.now()
  const id = await db.spots.add({ ...newSpot, createdAt: nowMs, updatedAt: nowMs })
  return id as number
}

export function listSpots(): Promise<Spot[]> {
  return db.spots.orderBy('name').toArray()
}

export async function updateSpot(id: number, changes: Partial<NewSpot>): Promise<boolean> {
  const updatedCount = await db.spots.update(id, { ...changes, updatedAt: Date.now() })
  return updatedCount === 1
}

/**
 * Deletes a spot. Its catches are either deleted too or kept and unlinked.
 * Runs in one transaction so it is all or nothing.
 */
export async function deleteSpot(
  id: number,
  options: { deleteCatches: boolean },
): Promise<void> {
  await db.transaction('rw', db.spots, db.catches, async () => {
    const catchesAtSpot = db.catches.where('spotId').equals(id)
    if (options.deleteCatches) {
      await catchesAtSpot.delete()
    } else {
      await catchesAtSpot.modify((catchRecord) => {
        delete catchRecord.spotId
      })
    }
    await db.spots.delete(id)
  })
}
