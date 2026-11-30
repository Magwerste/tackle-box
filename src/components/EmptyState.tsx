import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  message: string
  action?: { label: string; to: string }
}

export default function EmptyState({ icon: Icon, title, message, action }: EmptyStateProps) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-dashed border-loch-200 px-6 py-12 text-center dark:border-loch-600">
      <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-loch-100 text-loch-800 dark:bg-loch-800 dark:text-loch-100">
        <Icon aria-hidden className="size-7" />
      </div>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-1 max-w-xs text-loch-600 dark:text-loch-200">{message}</p>
      {action && (
        <Link
          to={action.to}
          className="mt-6 inline-flex min-h-12 items-center rounded-full bg-lure-500 px-6 font-semibold text-white hover:bg-lure-600"
        >
          {action.label}
        </Link>
      )}
    </div>
  )
}
