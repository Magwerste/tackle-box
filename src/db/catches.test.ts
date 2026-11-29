import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import {
  addCatch,
  deleteCatch,
  getCatch,
  listCatches,
  listCatchesBySpecies,
  restoreCatch,
  updateCatch,
  type NewCatch,
} from './catches'
import { db } from './db'
import { addSpot, deleteSpot } from './spots'

const pike: NewCatch = {
  speciesId: 'pike',
  caughtAt: Date.parse('2026-10-01T08:30:00Z'),
  lengthCm: 72,
  released: true,
}

beforeEach(async () => {
  await db.delete()
  await db.open()
})

describe('species seed', () => {
  it('populates the species table on first open', async () => {
    expect(await db.species.count()).toBeGreaterThan(20)
    expect(await db.species.get('mackerel')).toMatchObject({ habitat: 'sea' })
  })
})

describe('catches repository', () => {
  it('creates and reads a catch with timestamps', async () => {
    const id = await addCatch(pike)
    const savedCatch = await getCatch(id)
    expect(savedCatch).toMatchObject({ ...pike, id })
    expect(savedCatch?.createdAt).toBeTypeOf('number')
  })

  it('lists catches newest first', async () => {
    await addCatch(pike)
    await addCatch({ ...pike, caughtAt: pike.caughtAt + 1000, speciesId: 'perch' })
    const catchesNewestFirst = await listCatches()
    expect(catchesNewestFirst.map((catchRecord) => catchRecord.speciesId)).toEqual(['perch', 'pike'])
  })

  it('filters by species using the compound index', async () => {
    await addCatch(pike)
    await addCatch({ ...pike, speciesId: 'perch' })
    const pikeCatches = await listCatchesBySpecies('pike')
    expect(pikeCatches).toHaveLength(1)
  })

  it('updates fields and bumps updatedAt', async () => {
    const id = await addCatch(pike)
    const updatedAtBefore = (await getCatch(id))!.updatedAt
    await new Promise((resolve) => setTimeout(resolve, 5))
    expect(await updateCatch(id, { weightG: 2400 })).toBe(true)
    const catchAfterUpdate = await getCatch(id)
    expect(catchAfterUpdate?.weightG).toBe(2400)
    expect(catchAfterUpdate!.updatedAt).toBeGreaterThan(updatedAtBefore)
  })

  it('deletes a catch and can restore it for undo', async () => {
    const id = await addCatch(pike)
    const deletedCatch = await deleteCatch(id)
    expect(await getCatch(id)).toBeUndefined()
    await restoreCatch(deletedCatch!)
    expect(await getCatch(id)).toMatchObject({ speciesId: 'pike' })
  })
})

describe('spots repository', () => {
  it('unlinks catches when a spot is deleted without its catches', async () => {
    const spotId = await addSpot({ name: 'Loch Lomond, Balloch', lat: 56.0, lng: -4.58 })
    const catchId = await addCatch({ ...pike, spotId })
    await deleteSpot(spotId, { deleteCatches: false })
    expect((await getCatch(catchId))?.spotId).toBeUndefined()
  })

  it('deletes linked catches when asked', async () => {
    const spotId = await addSpot({ name: 'Gourock pier', lat: 55.96, lng: -4.82 })
    const catchId = await addCatch({ ...pike, spotId })
    await deleteSpot(spotId, { deleteCatches: true })
    expect(await getCatch(catchId)).toBeUndefined()
  })
})
