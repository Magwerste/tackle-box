import type { ReactNode } from 'react'

interface FormFieldProps {
  label: string
  hint?: string
  children: ReactNode
}

/** A label wrapped around its control, so tapping the label focuses the input. */
export default function FormField({ label, hint, children }: FormFieldProps) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-sm text-loch-600 dark:text-loch-200">{hint}</span>}
    </label>
  )
}
