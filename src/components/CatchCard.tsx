import { Fish } from 'lucide-react'
import { Link } from 'react-router'
import { useObjectUrl } from '../hooks/useObjectUrl'
import type { Catch, Species } from '../types/models'
import { formatCatchDate, formatLength, formatWeight } from '../utils/format'

interface CatchCardProps {
  catchRecord: Catch
  species?: Species
}

/** One row in the log. Tapping it opens the edit screen. */
export default function CatchCard({ catchRecord, species }: CatchCardProps) {
  const photoUrl = useObjectUrl(catchRecord.photo)
  const sizeSummary = [formatLength(catchRecord.lengthCm), formatWeight(catchRecord.weightG)]
    .filter(Boolean)
    .join(' · ')

  return (
    <Link
      to={`/catch/${catchRecord.id}/edit`}
      className="flex min-h-20 items-center gap-4 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-loch-100 active:scale-[0.99] dark:bg-loch-700 dark:ring-loch-600"
    >
      <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-loch-100 text-loch-600 dark:bg-loch-900 dark:text-loch-200">
        {photoUrl ? (
          <img src={photoUrl} alt="" className="size-full object-cover" />
        ) : (
          <Fish aria-hidden className="size-8" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold">{species?.name ?? 'Unknown species'}</h3>
        <p className="text-sm text-loch-600 dark:text-loch-200">{formatCatchDate(catchRecord.caughtAt)}</p>
        {sizeSummary && <p className="text-sm font-medium text-lure-600 dark:text-lure-400">{sizeSummary}</p>}
      </div>
      {catchRecord.released && (
        <span className="shrink-0 rounded-full bg-loch-100 px-2.5 py-1 text-xs font-medium text-loch-800 dark:bg-loch-900 dark:text-loch-100">
          Released
        </span>
      )}
    </Link>
  )
}
