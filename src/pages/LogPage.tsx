import { useLiveQuery } from 'dexie-react-hooks'
import { Fish } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import CatchCard from '../components/CatchCard'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import UndoBar from '../components/UndoBar'
import { listCatches, restoreCatch } from '../db/catches'
import { db } from '../db/db'
import type { Catch } from '../types/models'
import { formatDayHeading } from '../utils/format'

export default function LogPage() {
  // The edit screen sends the catch it just deleted in the navigation state.
  const routerLocation = useLocation()
  const navigate = useNavigate()
  const [recentlyDeletedCatch, setRecentlyDeletedCatch] = useState<Catch | undefined>(
    (routerLocation.state as { deletedCatch?: Catch } | null)?.deletedCatch,
  )

  // Clear the state so a page refresh does not show the Undo bar again.
  useEffect(() => {
    if (routerLocation.state) navigate(routerLocation.pathname, { replace: true, state: null })
  }, [routerLocation.state, routerLocation.pathname, navigate])

  const dismissUndoBar = useCallback(() => setRecentlyDeletedCatch(undefined), [])
  async function handleUndoDelete() {
    if (!recentlyDeletedCatch) return
    await restoreCatch(recentlyDeletedCatch)
    setRecentlyDeletedCatch(undefined)
  }

  // useLiveQuery re-runs the query whenever the catches table changes,
  // so adding, editing or deleting anywhere updates this list automatically.
  const catches = useLiveQuery(listCatches)
  const allSpecies = useLiveQuery(() => db.species.toArray())

  const speciesById = useMemo(
    () => new Map((allSpecies ?? []).map((speciesRecord) => [speciesRecord.id, speciesRecord])),
    [allSpecies],
  )

  // The list is newest first, so catches from the same day are already next to each other.
  const catchGroups = useMemo(() => {
    const groups: { heading: string; catches: Catch[] }[] = []
    for (const catchRecord of catches ?? []) {
      const heading = formatDayHeading(catchRecord.caughtAt)
      const lastGroup = groups.at(-1)
      if (lastGroup?.heading === heading) lastGroup.catches.push(catchRecord)
      else groups.push({ heading, catches: [catchRecord] })
    }
    return groups
  }, [catches])

  const distinctSpeciesCount = useMemo(
    () => new Set((catches ?? []).map((catchRecord) => catchRecord.speciesId)).size,
    [catches],
  )

  return (
    <>
      <PageHeader title="Tackle Box" subtitle="Your catch log" showLogo />

      {catches === undefined ? (
        <p className="text-loch-600 dark:text-loch-200">Loading catches...</p>
      ) : catches.length === 0 ? (
        <EmptyState
          icon={Fish}
          title="No catches yet"
          message="Log your first fish and it will show up here and on the map."
          action={{ label: 'Log a catch', to: '/catch/new' }}
        />
      ) : (
        <>
          <section aria-label="Summary" className="mb-6 grid grid-cols-2 gap-3 md:max-w-md">
            <div className="rounded-2xl bg-loch-800 p-4 text-sand-50">
              <p className="text-sm opacity-80">Catches</p>
              <p className="text-3xl font-bold">{catches.length}</p>
            </div>
            <div className="rounded-2xl bg-white p-4 ring-1 ring-loch-100 dark:bg-loch-700 dark:ring-loch-600">
              <p className="text-sm text-loch-600 dark:text-loch-200">Species</p>
              <p className="text-3xl font-bold">{distinctSpeciesCount}</p>
            </div>
          </section>

          {catchGroups.map((group) => (
            <section key={group.heading} className="mb-6">
              <h2 className="mb-3 text-sm font-semibold tracking-wide text-loch-600 uppercase dark:text-loch-200">
                {group.heading}
              </h2>
              <ul className="grid gap-3 lg:grid-cols-2">
                {group.catches.map((catchRecord) => (
                  <li key={catchRecord.id}>
                    <CatchCard catchRecord={catchRecord} species={speciesById.get(catchRecord.speciesId)} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </>
      )}

      {recentlyDeletedCatch && (
        <UndoBar message="Catch deleted" onUndo={handleUndoDelete} onDismiss={dismissUndoBar} />
      )}
    </>
  )
}
