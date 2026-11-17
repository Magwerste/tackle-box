const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

export function formatCatchDate(epochMs: number): string {
  return dateFormat.format(epochMs)
}

export function formatLength(cm?: number): string | undefined {
  return cm === undefined ? undefined : `${cm} cm`
}

/** Grams under 1 kg, kilograms with one decimal above. */
export function formatWeight(grams?: number): string | undefined {
  if (grams === undefined) return undefined
  return grams < 1000 ? `${grams} g` : `${(grams / 1000).toFixed(1)} kg`
}
