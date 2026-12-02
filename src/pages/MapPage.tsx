import { useLiveQuery } from 'dexie-react-hooks'
import { MapPin as MapPinIcon } from 'lucide-react'
import { useMemo } from 'react'
import CatchMap from '../components/CatchMap'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import { listCatches } from '../db/catches'
import { db } from '../db/db'
import type { MapPin } from '../hooks/useCatchMap'
import { formatCatchDate } from '../utils/format'

export default function MapPage() {
  const catches = useLiveQuery(listCatches)
  const allSpecies = useLiveQuery(() => db.species.toArray())

  const pins = useMemo<MapPin[]>(() => {
    const speciesNameById = new Map((allSpecies ?? []).map((speciesRecord) => [speciesRecord.id, speciesRecord.name]))
    const pinned: MapPin[] = []
    for (const catchRecord of catches ?? []) {
      if (catchRecord.id === undefined || catchRecord.lat === undefined || catchRecord.lng === undefined) continue
      pinned.push({
        id: catchRecord.id,
        title: speciesNameById.get(catchRecord.speciesId) ?? 'Unknown species',
        subtitle: formatCatchDate(catchRecord.caughtAt),
        lat: catchRecord.lat,
        lng: catchRecord.lng,
      })
    }
    return pinned
  }, [catches, allSpecies])

  if (catches === undefined || allSpecies === undefined) {
    return (
      <>
        <PageHeader title="Map" />
        <p className="text-loch-600 dark:text-loch-200">Loading map...</p>
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="Map"
        subtitle={pins.length === 1 ? '1 catch pinned' : `${pins.length} catches pinned`}
      />
      {pins.length === 0 ? (
        <EmptyState
          icon={MapPinIcon}
          title="No pinned catches yet"
          message="Tap Use my location when you log a catch and it will appear here."
          action={{ label: 'Log a catch', to: '/catch/new' }}
        />
      ) : (
        <CatchMap pins={pins} />
      )}
    </>
  )
}
