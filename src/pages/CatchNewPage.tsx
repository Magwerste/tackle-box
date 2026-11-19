import { Camera } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'

export default function CatchNewPage() {
  return (
    <>
      <PageHeader title="Log a catch" />
      <EmptyState
        icon={Camera}
        title="Catch form coming soon"
        message="Photo, location, species and size will be captured here."
      />
    </>
  )
}
