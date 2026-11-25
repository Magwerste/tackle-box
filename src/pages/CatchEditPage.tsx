import { useLiveQuery } from 'dexie-react-hooks'
import { FishOff } from 'lucide-react'
import { useNavigate, useParams } from 'react-router'
import CatchForm from '../components/CatchForm'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import { deleteCatch, getCatch, updateCatch } from '../db/catches'

export default function CatchEditPage() {
  const navigate = useNavigate()
  const catchId = Number(useParams().id)

  // undefined while loading, null when there is no such catch.
  const catchToEdit = useLiveQuery(async () => (await getCatch(catchId)) ?? null, [catchId])

  if (catchToEdit === undefined) return <p className="pt-4">Loading...</p>

  if (catchToEdit === null) {
    return (
      <EmptyState
        icon={FishOff}
        title="Catch not found"
        message="It may have been deleted."
        action={{ label: 'Back to the log', to: '/' }}
      />
    )
  }

  return (
    <>
      <PageHeader title="Edit catch" />
      <CatchForm
        initialCatch={catchToEdit}
        submitLabel="Save changes"
        onSave={async (catchValues) => {
          await updateCatch(catchId, catchValues)
          navigate('/')
        }}
        onDelete={async () => {
          const deletedCatch = await deleteCatch(catchId)
          // The log page offers an Undo for this catch.
          navigate('/', { state: { deletedCatch } })
        }}
      />
    </>
  )
}
