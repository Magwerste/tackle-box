import { useLiveQuery } from 'dexie-react-hooks'
import { Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import type { NewCatch } from '../db/catches'
import { db } from '../db/db'
import type { Catch } from '../types/models'
import {
  dateTimeLocalToEpochMs,
  epochMsToDateTimeLocal,
  gramsToKgText,
  kgTextToGrams,
  parseWholeNumber,
  trimOrUndefined,
} from '../utils/formValues'
import { speciesOptionsForList } from '../utils/species'
import FormField from './FormField'
import { inputClass, primaryButtonClass, secondaryButtonClass } from './formStyles'
import LocationField, { type CatchLocation } from './LocationField'
import PhotoPicker from './PhotoPicker'

interface CatchFormProps {
  /** Present when editing. Every field starts from this catch. */
  initialCatch?: Catch
  submitLabel: string
  onSave: (catchValues: NewCatch) => Promise<void>
  /** Only passed when editing. Shows the delete button. */
  onDelete?: () => Promise<void>
}

/** Create and edit form for a catch. Holds the values as text and converts them on save. */
export default function CatchForm({ initialCatch, submitLabel, onSave, onDelete }: CatchFormProps) {
  const speciesOptions = useLiveQuery(async () => speciesOptionsForList(await db.species.toArray()))

  const [photo, setPhoto] = useState(initialCatch?.photo)
  const [speciesId, setSpeciesId] = useState(initialCatch?.speciesId ?? '')
  const [caughtAtText, setCaughtAtText] = useState(() =>
    epochMsToDateTimeLocal(initialCatch?.caughtAt ?? Date.now()),
  )
  const [lengthCmText, setLengthCmText] = useState(initialCatch?.lengthCm?.toString() ?? '')
  const [weightKgText, setWeightKgText] = useState(gramsToKgText(initialCatch?.weightG))
  const [bait, setBait] = useState(initialCatch?.bait ?? '')
  const [method, setMethod] = useState(initialCatch?.method ?? '')
  const [released, setReleased] = useState(initialCatch?.released ?? true)
  const [notes, setNotes] = useState(initialCatch?.notes ?? '')
  const [catchLocation, setCatchLocation] = useState<CatchLocation | undefined>(
    initialCatch?.lat !== undefined && initialCatch.lng !== undefined
      ? { lat: initialCatch.lat, lng: initialCatch.lng, accuracyM: initialCatch.accuracyM }
      : undefined,
  )

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string>()

  /**
   * Runs a save or delete once at a time. On success the caller navigates away, so
   * isSubmitting stays true until the form unmounts. It only resets after a failure.
   */
  async function runFormAction(action: () => Promise<void>, failureMessage: string) {
    if (isSubmitting) return
    setIsSubmitting(true)
    setErrorMessage(undefined)
    try {
      await action()
    } catch {
      setErrorMessage(failureMessage)
      setIsSubmitting(false)
    }
  }

  // Cleared fields are passed as undefined. Dexie's update removes a property set to undefined,
  // so clearing a field while editing really removes it from the record.
  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    void runFormAction(
      () =>
        onSave({
          speciesId,
          caughtAt: dateTimeLocalToEpochMs(caughtAtText) ?? Date.now(),
          lengthCm: parseWholeNumber(lengthCmText),
          weightG: kgTextToGrams(weightKgText),
          bait: trimOrUndefined(bait),
          method: trimOrUndefined(method),
          released,
          notes: trimOrUndefined(notes),
          photo,
          lat: catchLocation?.lat,
          lng: catchLocation?.lng,
          accuracyM: catchLocation?.accuracyM,
        }),
      'The catch could not be saved. Your device storage may be full.',
    )
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-5 lg:max-w-none">
      <div className="space-y-5 lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-10 lg:space-y-0">
        <div className="space-y-5">
          <PhotoPicker photo={photo} onPhotoChange={setPhoto} />

          <FormField label="Species">
            <select
              required
              value={speciesId}
              onChange={(event) => setSpeciesId(event.target.value)}
              className={inputClass}
            >
              <option value="" disabled>
                Choose a species
              </option>
              {speciesOptions?.map((speciesOption) => (
                <option key={speciesOption.id} value={speciesOption.id}>
                  {speciesOption.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Date and time">
            <input
              type="datetime-local"
              required
              value={caughtAtText}
              onChange={(event) => setCaughtAtText(event.target.value)}
              className={inputClass}
            />
          </FormField>

          <div className="grid grid-cols-2 gap-3">
            <FormField label="Length (cm)">
              <input
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                value={lengthCmText}
                onChange={(event) => setLengthCmText(event.target.value)}
                className={inputClass}
              />
            </FormField>
            <FormField label="Weight (kg)">
              <input
                type="number"
                inputMode="decimal"
                min={0.001}
                step={0.001}
                value={weightKgText}
                onChange={(event) => setWeightKgText(event.target.value)}
                className={inputClass}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <FormField label="Bait or lure">
              <input value={bait} onChange={(event) => setBait(event.target.value)} className={inputClass} />
            </FormField>
            <FormField label="Method">
              <input
                value={method}
                onChange={(event) => setMethod(event.target.value)}
                placeholder="Spinning, fly..."
                className={inputClass}
              />
            </FormField>
          </div>
        </div>

        <div className="space-y-5">
          <LocationField catchLocation={catchLocation} onCatchLocationChange={setCatchLocation} />

          <label className="flex min-h-12 items-center gap-3">
            <input
              type="checkbox"
              checked={released}
              onChange={(event) => setReleased(event.target.checked)}
              className="size-6 accent-lure-500"
            />
            <span className="font-medium">Released</span>
          </label>

          <FormField label="Notes">
            <textarea
              rows={3}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              className={`${inputClass} py-3`}
            />
          </FormField>
        </div>
      </div>

      {errorMessage && (
        <p role="alert" className="text-red-700 dark:text-red-300">
          {errorMessage}
        </p>
      )}

      <div className="space-y-5 lg:flex lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-4 lg:space-y-0">
        <button type="submit" disabled={isSubmitting} className={`${primaryButtonClass} lg:w-auto lg:min-w-64`}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>

        {onDelete && (
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => void runFormAction(onDelete, 'The catch could not be deleted.')}
            className={`${secondaryButtonClass} w-full text-red-700 lg:w-auto dark:text-red-300`}
          >
            <Trash2 aria-hidden className="size-5" />
            Delete catch
          </button>
        )}
      </div>
    </form>
  )
}
