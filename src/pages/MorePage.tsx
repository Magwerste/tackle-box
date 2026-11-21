import { Settings } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'

export default function MorePage() {
  return (
    <>
      <PageHeader title="More" />
      <EmptyState
        icon={Settings}
        title="Spots, gear and settings"
        message="Saved spots, gear presets, the species guide and settings will live here."
      />
    </>
  )
}
