const catchDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

export function formatCatchDate(epochMs: number): string {
  return catchDateFormatter.format(epochMs)
}

export function formatLength(lengthCm?: number): string | undefined {
  return lengthCm === undefined ? undefined : `${lengthCm} cm`
}

/** Grams under 1 kg, kilograms with one decimal above. */
export function formatWeight(grams?: number): string | undefined {
  if (grams === undefined) return undefined
  return grams < 1000 ? `${grams} g` : `${(grams / 1000).toFixed(1)} kg`
}

const dayHeadingFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

const dayHeadingWithYearFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

function startOfDay(epochMs: number): number {
  const day = new Date(epochMs)
  day.setHours(0, 0, 0, 0)
  return day.getTime()
}

export function formatDayHeading(epochMs: number, nowMs: number = Date.now()): string {
  const daysAgo = Math.round((startOfDay(nowMs) - startOfDay(epochMs)) / 86_400_000)
  if (daysAgo === 0) return 'Today'
  if (daysAgo === 1) return 'Yesterday'
  const isSameYear = new Date(epochMs).getFullYear() === new Date(nowMs).getFullYear()
  return (isSameYear ? dayHeadingFormatter : dayHeadingWithYearFormatter).format(epochMs)
}
