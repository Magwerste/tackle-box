import { describe, expect, it } from 'vitest'
import { speciesSeed } from '../data/species'
import { speciesListLabel, speciesOptionsForList } from './species'

describe('speciesListLabel', () => {
  it('puts the kind of fish first and the variety in brackets', () => {
    expect(speciesListLabel('Brown trout')).toBe('Trout (Brown)')
    expect(speciesListLabel('Atlantic salmon')).toBe('Salmon (Atlantic)')
    expect(speciesListLabel('Lesser spotted dogfish')).toBe('Dogfish (Lesser spotted)')
  })

  it('leaves single words and names with brackets alone', () => {
    expect(speciesListLabel('Pike')).toBe('Pike')
    expect(speciesListLabel('Coalfish (saithe)')).toBe('Coalfish (saithe)')
  })

  it('handles a custom species typed in lower case', () => {
    expect(speciesListLabel('steelhead trout')).toBe('Trout (Steelhead)')
  })
})

describe('speciesOptionsForList', () => {
  const labels = speciesOptionsForList(speciesSeed).map((option) => option.label)

  it('keeps the trouts together, in order', () => {
    const first = labels.indexOf('Trout (Brown)')
    expect(labels.slice(first, first + 3)).toEqual(['Trout (Brown)', 'Trout (Rainbow)', 'Trout (Sea)'])
  })

  it('keeps the eels together', () => {
    const first = labels.indexOf('Eel (Conger)')
    expect(labels.slice(first, first + 2)).toEqual(['Eel (Conger)', 'Eel (European)'])
  })

  it('lists every species once, and keeps the id for saving', () => {
    expect(labels).toHaveLength(speciesSeed.length)
    expect(speciesOptionsForList(speciesSeed).find((option) => option.label === 'Trout (Rainbow)')?.id).toBe(
      'rainbow-trout',
    )
  })
})
