import { Fish } from 'lucide-react'
import type { Catch, Species } from '../types/models'
import { formatCatchDate, formatLength, formatWeight } from '../utils/format'

interface CatchCardProps {
  record: Catch
  species?: Species
}

export default function CatchCard({ record, species }: CatchCardProps) {
  const size = [formatLength(record.lengthCm), formatWeight(record.weightG)]
    .filter(Boolean)
    .join(' · ')

  return (
    <article className="flex items-center gap-4 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-loch-100 dark:bg-loch-800 dark:ring-loch-600">
      <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-loch-100 text-loch-600 dark:bg-loch-900 dark:text-loch-200">
        <Fish aria-hidden className="size-8" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold">{species?.name ?? 'Unknown species'}</h3>
        <p className="text-sm text-loch-600 dark:text-loch-200">{formatCatchDate(record.caughtAt)}</p>
        {size && <p className="text-sm font-medium text-lure-600 dark:text-lure-400">{size}</p>}
      </div>
      {record.released && (
        <span className="rounded-full bg-loch-100 px-2.5 py-1 text-xs font-medium text-loch-800 dark:bg-loch-900 dark:text-loch-100">
          Released
        </span>
      )}
    </article>
  )
}
