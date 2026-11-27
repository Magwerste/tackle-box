import Dexie, { type EntityTable } from 'dexie'
import { speciesSeed } from '../data/species'
import type { Catch, Gear, Setting, Species, Spot } from '../types/models'

export type TackleBoxDB = Dexie & {
  catches: EntityTable<Catch, 'id'>
  spots: EntityTable<Spot, 'id'>
  gear: EntityTable<Gear, 'id'>
  species: EntityTable<Species, 'id'>
  settings: EntityTable<Setting, 'key'>
}

export const db = new Dexie('tackle-box') as TackleBoxDB

// Only indexed fields are listed. Every other property is still stored.
// The compound index lets us query one species ordered by date efficiently.
db.version(1).stores({
  catches: '++id, speciesId, spotId, caughtAt, [speciesId+caughtAt]',
  spots: '++id, name',
  gear: '++id, type',
  species: 'id, name, habitat',
  settings: 'key',
})

// Runs once, the first time the database is created on a device.
db.on('populate', (transaction) => {
  transaction.table('species').bulkAdd(speciesSeed)
})
