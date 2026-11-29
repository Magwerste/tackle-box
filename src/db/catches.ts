import Dexie from 'dexie'
import type { Catch } from '../types/models'
import { db } from './db'

/** What the UI provides when creating a catch. Timestamps are set here. */
export type NewCatch = Omit<Catch, 'id' | 'createdAt' | 'updatedAt'>

export async function addCatch(newCatch: NewCatch): Promise<number> {
  const nowMs = Date.now()
  const id = await db.catches.add({ ...newCatch, createdAt: nowMs, updatedAt: nowMs })
  return id as number
}

export function getCatch(id: number): Promise<Catch | undefined> {
  return db.catches.get(id)
}

/** Newest first. Used with useLiveQuery so the UI re-renders on every write. */
export function listCatches(): Promise<Catch[]> {
  return db.catches.orderBy('caughtAt').reverse().toArray()
}

export function listCatchesBySpecies(speciesId: string): Promise<Catch[]> {
  return db.catches
    .where('[speciesId+caughtAt]')
    .between([speciesId, Dexie.minKey], [speciesId, Dexie.maxKey])
    .reverse()
    .toArray()
}

export async function updateCatch(
  id: number,
  changes: Partial<NewCatch>,
): Promise<boolean> {
  const updatedCount = await db.catches.update(id, { ...changes, updatedAt: Date.now() })
  return updatedCount === 1
}

/**
 * Deletes a catch and returns the removed record,
 * so the caller can offer an Undo with restoreCatch.
 */
export async function deleteCatch(id: number): Promise<Catch | undefined> {
  return db.transaction('rw', db.catches, async () => {
    const catchToDelete = await db.catches.get(id)
    if (catchToDelete) await db.catches.delete(id)
    return catchToDelete
  })
}

/** Puts a deleted catch back with its original id. */
export async function restoreCatch(deletedCatch: Catch): Promise<void> {
  await db.catches.put(deletedCatch)
}
