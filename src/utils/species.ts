import type { Species } from '../types/models'

function capitalise(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** "Brown trout" becomes "Trout (Brown)", so related species sort together. */
export function speciesListLabel(name: string): string {
  const words = name.trim().split(/\s+/)
  if (words.length < 2 || name.includes('(')) return name
  const kind = words[words.length - 1]
  const variety = words.slice(0, -1).join(' ')
  return `${capitalise(kind)} (${capitalise(variety)})`
}

export interface SpeciesOption {
  id: string
  label: string
}

export function speciesOptionsForList(allSpecies: Species[]): SpeciesOption[] {
  return allSpecies
    .map((speciesRecord) => ({ id: speciesRecord.id, label: speciesListLabel(speciesRecord.name) }))
    .sort((first, second) => first.label.localeCompare(second.label, 'en-GB'))
}
