import { LocateFixed, X } from 'lucide-react'
import { useGeolocation } from '../hooks/useGeolocation'
import { secondaryButtonClass } from './formStyles'

export interface CatchLocation {
  lat: number
  lng: number
  accuracyM?: number
}

interface LocationFieldProps {
  catchLocation?: CatchLocation
  onCatchLocationChange: (catchLocation?: CatchLocation) => void
}

const locationFailureMessages = {
  denied: 'Location is blocked. Allow it in your browser settings, or save without a location.',
  unavailable: 'Your location is not available right now. You can save without it.',
  timeout: 'Finding your location took too long. Try again, or save without it.',
} as const

/** Pins the catch to the current position. Always optional, so a failure never blocks saving. */
export default function LocationField({ catchLocation, onCatchLocationChange }: LocationFieldProps) {
  const { status, locate } = useGeolocation()
  const isLocating = status === 'locating'

  async function handleUseCurrentLocation() {
    const positionFix = await locate()
    if (positionFix) {
      onCatchLocationChange({ lat: positionFix.lat, lng: positionFix.lng, accuracyM: positionFix.accuracyM })
    }
  }

  return (
    <section aria-labelledby="location-heading">
      <h2 id="location-heading" className="mb-1.5 text-sm font-medium">
        Location
      </h2>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleUseCurrentLocation}
          disabled={isLocating}
          className={`${secondaryButtonClass} flex-1`}
        >
          <LocateFixed aria-hidden className="size-5" />
          {isLocating ? 'Finding you...' : catchLocation ? 'Update location' : 'Use my location'}
        </button>
        {catchLocation && (
          <button
            type="button"
            onClick={() => onCatchLocationChange(undefined)}
            aria-label="Remove location"
            className={`${secondaryButtonClass} size-12 px-0`}
          >
            <X aria-hidden className="size-5" />
          </button>
        )}
      </div>

      {catchLocation && (
        <p className="mt-2 text-sm text-loch-600 dark:text-loch-200">
          {catchLocation.lat.toFixed(5)}, {catchLocation.lng.toFixed(5)}
          {catchLocation.accuracyM !== undefined && ` (within ${catchLocation.accuracyM} m)`}
        </p>
      )}
      {(status === 'denied' || status === 'unavailable' || status === 'timeout') && (
        <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-300">
          {locationFailureMessages[status]}
        </p>
      )}
    </section>
  )
}
