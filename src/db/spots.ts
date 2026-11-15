import type { Spot } from '../types/models'
import { db } from './db'

export type NewSpot = Omit<Spot, 'id' | 'createdAt' | 'updatedAt'>

export async function addSpot(input: NewSpot): Promise<number> {
  const now = Date.now()
  const id = await db.spots.add({ ...input, createdAt: now, updatedAt: now })
  return id as number
}

export function listSpots(): Promise<Spot[]> {
  return db.spots.orderBy('name').toArray()
}

export async function updateSpot(id: number, changes: Partial<NewSpot>): Promise<boolean> {
  const updated = await db.spots.update(id, { ...changes, updatedAt: Date.now() })
  return updated === 1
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
    const linked = db.catches.where('spotId').equals(id)
    if (options.deleteCatches) {
      await linked.delete()
    } else {
      await linked.modify((c) => {
        delete c.spotId
      })
    }
    await db.spots.delete(id)
  })
}
