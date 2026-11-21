import { MapPin } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'

export default function MapPage() {
  return (
    <>
      <PageHeader title="Map" subtitle="Your catches and saved spots" />
      <EmptyState
        icon={MapPin}
        title="Map coming soon"
        message="Every catch will be pinned here using your location."
      />
    </>
  )
}
