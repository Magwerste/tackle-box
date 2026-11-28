/**
 * Conversions between what the catch form shows (strings) and what the
 * database stores (epoch milliseconds, whole centimetres, whole grams).
 */

const padToTwoDigits = (number: number) => String(number).padStart(2, '0')

/** Epoch ms to the local "YYYY-MM-DDTHH:mm" value a datetime-local input expects. */
export function epochMsToDateTimeLocal(epochMs: number): string {
  const date = new Date(epochMs)
  const datePart = `${date.getFullYear()}-${padToTwoDigits(date.getMonth() + 1)}-${padToTwoDigits(date.getDate())}`
  const timePart = `${padToTwoDigits(date.getHours())}:${padToTwoDigits(date.getMinutes())}`
  return `${datePart}T${timePart}`
}

/** The reverse of epochMsToDateTimeLocal, read as local time. Undefined when empty or invalid. */
export function dateTimeLocalToEpochMs(dateTimeLocalText: string): number | undefined {
  if (!dateTimeLocalText) return undefined
  const epochMs = new Date(dateTimeLocalText).getTime()
  return Number.isNaN(epochMs) ? undefined : epochMs
}

/** Blank or invalid text gives undefined, otherwise a whole number. */
export function parseWholeNumber(text: string): number | undefined {
  if (text.trim() === '') return undefined
  const parsedNumber = Number(text)
  return Number.isFinite(parsedNumber) ? Math.round(parsedNumber) : undefined
}

/** The form takes kilograms, the database stores whole grams. */
export function kgTextToGrams(kilogramsText: string): number | undefined {
  if (kilogramsText.trim() === '') return undefined
  const kilograms = Number(kilogramsText)
  return Number.isFinite(kilograms) ? Math.round(kilograms * 1000) : undefined
}

export function gramsToKgText(grams?: number): string {
  return grams === undefined ? '' : String(grams / 1000)
}

/** Trimmed text, or undefined when blank so empty fields are not stored. */
export function trimOrUndefined(text: string): string | undefined {
  const trimmedText = text.trim()
  return trimmedText === '' ? undefined : trimmedText
}
