import { describe, expect, it } from 'vitest'
import { cameraFailureFromName, geoFailureFromCode } from './deviceErrors'
import { fitWithin } from './image'

describe('geoFailureFromCode', () => {
  it('maps the three standard error codes', () => {
    expect(geoFailureFromCode(1)).toBe('denied')
    expect(geoFailureFromCode(2)).toBe('unavailable')
    expect(geoFailureFromCode(3)).toBe('timeout')
  })

  it('treats unknown codes as unavailable', () => {
    expect(geoFailureFromCode(99)).toBe('unavailable')
  })
})

describe('cameraFailureFromName', () => {
  it('reports blocked permission and insecure origins as denied', () => {
    expect(cameraFailureFromName('NotAllowedError')).toBe('denied')
    expect(cameraFailureFromName('SecurityError')).toBe('denied')
  })

  it('reports a missing camera as unavailable', () => {
    expect(cameraFailureFromName('NotFoundError')).toBe('unavailable')
  })

  it('reports anything else as a generic error', () => {
    expect(cameraFailureFromName('NotReadableError')).toBe('error')
    expect(cameraFailureFromName('')).toBe('error')
  })
})

describe('fitWithin', () => {
  it('scales the longest edge down and keeps the aspect ratio', () => {
    expect(fitWithin(4000, 3000, 1600)).toEqual({ width: 1600, height: 1200 })
    expect(fitWithin(3000, 4000, 1600)).toEqual({ width: 1200, height: 1600 })
  })

  it('never enlarges a small image', () => {
    expect(fitWithin(800, 600, 1600)).toEqual({ width: 800, height: 600 })
  })
})
