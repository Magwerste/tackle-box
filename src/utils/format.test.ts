import { describe, expect, it } from 'vitest'
import { formatDayHeading } from './format'

const now = new Date(2026, 11, 5, 15, 30).getTime()

describe('formatDayHeading', () => {
  it('says Today for any time on the same day', () => {
    expect(formatDayHeading(new Date(2026, 11, 5, 0, 5).getTime(), now)).toBe('Today')
    expect(formatDayHeading(new Date(2026, 11, 5, 23, 59).getTime(), now)).toBe('Today')
  })

  it('says Yesterday for the day before, even late at night', () => {
    expect(formatDayHeading(new Date(2026, 11, 4, 23, 59).getTime(), now)).toBe('Yesterday')
  })

  it('shows a short date earlier in the same year', () => {
    expect(formatDayHeading(new Date(2026, 10, 28, 9, 0).getTime(), now)).toBe('Sat 28 Nov')
  })

  it('adds the year for other years', () => {
    const heading = formatDayHeading(new Date(2025, 11, 5, 9, 0).getTime(), now)
    expect(heading).toContain('5 Dec')
    expect(heading).toContain('2025')
  })
})
