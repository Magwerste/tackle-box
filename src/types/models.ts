/** Conditions captured from the weather API at the time of a catch. */
export interface Weather {
  tempC: number
  windKph: number
  pressureHpa: number
  cloudPct: number
}

/** A single logged fish. The main entity for CRUD. */
export interface Catch {
  id?: number
  speciesId: string
  spotId?: number
  /** Epoch milliseconds. */
  caughtAt: number
  lat?: number
  lng?: number
  accuracyM?: number
  /** Stored as whole numbers to avoid floating point drift. */
  lengthCm?: number
  weightG?: number
  bait?: string
  method?: string
  released: boolean
  photo?: Blob
  weather?: Weather
  notes?: string
  createdAt: number
  updatedAt: number
}

export type SpotAccess = 'shore' | 'bank' | 'boat'

/** A saved fishing mark. */
export interface Spot {
  id?: number
  name: string
  lat: number
  lng: number
  access?: SpotAccess
  notes?: string
  createdAt: number
  updatedAt: number
}

export type GearType = 'rod' | 'reel' | 'lure' | 'bait' | 'other'

/** A rod, lure or bait preset for quick picking. */
export interface Gear {
  id?: number
  name: string
  type: GearType
  retired: boolean
  createdAt: number
}

export type Habitat = 'sea' | 'freshwater' | 'migratory'

/** A fish species. Seeded on first run, custom ones can be added. */
export interface Species {
  id: string
  name: string
  latin: string
  habitat: Habitat
  custom?: boolean
}

/** Key value app settings such as units and theme. */
export interface Setting {
  key: string
  value: unknown
}
