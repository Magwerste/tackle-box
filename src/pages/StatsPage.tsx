import { ChartColumn } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'

export default function StatsPage() {
  return (
    <>
      <PageHeader title="Stats" subtitle="Personal bests and patterns" />
      <EmptyState
        icon={ChartColumn}
        title="Stats coming soon"
        message="Catches per month, species split and personal bests will appear here."
      />
    </>
  )
}
