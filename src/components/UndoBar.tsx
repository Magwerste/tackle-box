import { useEffect } from 'react'

interface UndoBarProps {
  message: string
  onUndo: () => void
  onDismiss: () => void
  /** Milliseconds before the bar hides itself. */
  durationMs?: number
}

/** A short lived bar above the bottom navigation that offers to reverse an action. */
export default function UndoBar({ message, onUndo, onDismiss, durationMs = 8000 }: UndoBarProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, durationMs)
    return () => clearTimeout(timer)
  }, [onDismiss, durationMs])

  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-28 z-20 mx-auto flex max-w-md items-center justify-between gap-4 rounded-2xl bg-loch-800 py-2 pr-2 pl-4 text-sand-50 shadow-lg md:bottom-6"
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={onUndo}
        className="min-h-12 rounded-full px-4 font-semibold text-lure-400 hover:bg-loch-600"
      >
        Undo
      </button>
    </div>
  )
}
