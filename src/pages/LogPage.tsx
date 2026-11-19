import { useLiveQuery } from 'dexie-react-hooks'
import { Fish } from 'lucide-react'
import { useMemo } from 'react'
import CatchCard from '../components/CatchCard'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import { listCatches } from '../db/catches'
import { db } from '../db/db'

export default function LogPage() {
  // useLiveQuery re-runs the query whenever the catches table changes,
  // so adding, editing or deleting anywhere updates this list automatically.
  const catches = useLiveQuery(listCatches)
  const species = useLiveQuery(() => db.species.toArray())

  const speciesById = useMemo(
    () => new Map((species ?? []).map((s) => [s.id, s])),
    [species],
  )

  const speciesCount = useMemo(
    () => new Set((catches ?? []).map((c) => c.speciesId)).size,
    [catches],
  )

  return (
    <>
      <PageHeader title="Tackle Box" subtitle="Your catch log" />

      {catches === undefined ? (
        <p className="text-loch-600 dark:text-loch-200">Loading catches...</p>
      ) : catches.length === 0 ? (
        <EmptyState
          icon={Fish}
          title="No catches yet"
          message="Log your first fish and it will show up here, on the map and in your stats."
          action={{ label: 'Log a catch', to: '/catch/new' }}
        />
      ) : (
        <>
          <section aria-label="Summary" className="mb-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-loch-800 p-4 text-sand-50">
              <p className="text-sm opacity-80">Catches</p>
              <p className="text-3xl font-bold">{catches.length}</p>
            </div>
            <div className="rounded-2xl bg-white p-4 ring-1 ring-loch-100 dark:bg-loch-800 dark:ring-loch-600">
              <p className="text-sm text-loch-600 dark:text-loch-200">Species</p>
              <p className="text-3xl font-bold">{speciesCount}</p>
            </div>
          </section>

          <h2 className="mb-3 text-lg font-semibold">Recent catches</h2>
          <ul className="space-y-3">
            {catches.map((c) => (
              <li key={c.id}>
                <CatchCard record={c} species={speciesById.get(c.speciesId)} />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
