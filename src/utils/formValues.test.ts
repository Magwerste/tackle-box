import { describe, expect, it } from 'vitest'
import {
  dateTimeLocalToEpochMs,
  epochMsToDateTimeLocal,
  gramsToKgText,
  kgTextToGrams,
  parseWholeNumber,
  trimOrUndefined,
} from './formValues'

describe('datetime-local conversion', () => {
  it('round trips to the minute in local time', () => {
    const epochMs = new Date(2026, 9, 1, 8, 30).getTime()
    expect(epochMsToDateTimeLocal(epochMs)).toBe('2026-10-01T08:30')
    expect(dateTimeLocalToEpochMs('2026-10-01T08:30')).toBe(epochMs)
  })

  it('returns undefined for empty or invalid input', () => {
    expect(dateTimeLocalToEpochMs('')).toBeUndefined()
    expect(dateTimeLocalToEpochMs('not a date')).toBeUndefined()
  })
})

describe('number parsing', () => {
  it('treats blank as undefined and rounds to whole numbers', () => {
    expect(parseWholeNumber('')).toBeUndefined()
    expect(parseWholeNumber('  ')).toBeUndefined()
    expect(parseWholeNumber('72')).toBe(72)
    expect(parseWholeNumber('72.6')).toBe(73)
  })

  it('converts kilograms to whole grams without float drift', () => {
    expect(kgTextToGrams('1.234')).toBe(1234)
    expect(kgTextToGrams('0.1')).toBe(100)
    expect(kgTextToGrams('')).toBeUndefined()
  })

  it('converts grams back to kilogram text', () => {
    expect(gramsToKgText(1234)).toBe('1.234')
    expect(gramsToKgText(undefined)).toBe('')
  })
})

describe('trimOrUndefined', () => {
  it('trims and drops blanks', () => {
    expect(trimOrUndefined('  worm ')).toBe('worm')
    expect(trimOrUndefined('   ')).toBeUndefined()
  })
})
