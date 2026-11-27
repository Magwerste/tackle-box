import { useCallback, useEffect, useRef, useState } from 'react'
import { geoFailureFromCode, type GeoFailure } from '../utils/deviceErrors'

export type GeoStatus = 'idle' | 'locating' | 'success' | GeoFailure

/** A position fix in the shape the Catch and Spot models use. */
export interface GeoFix {
  lat: number
  lng: number
  accuracyM: number
  /** Epoch milliseconds when the fix was taken. */
  timestamp: number
}

interface UseGeolocationOptions {
  /** Ask for GPS rather than Wi-Fi or cell position. Slower, more accurate. */
  preferHighAccuracy?: boolean
  /** Give up after this many milliseconds. */
  timeoutMs?: number
  /** Accept a cached fix up to this old, in milliseconds. */
  maxAgeMs?: number
}

/**
 * One shot location lookup. Nothing is requested until `locate()` is called,
 * so the permission prompt appears from a user tap, which iOS requires.
 *
 * `locate()` resolves to the fix, or null when it failed. The failure reason
 * is in `status`: 'denied' means the user blocked location, 'unavailable' means
 * no signal or no support, 'timeout' means it took too long. In every failure
 * case the caller can carry on without a location.
 */
export function useGeolocation({
  preferHighAccuracy = true,
  timeoutMs = 15_000,
  maxAgeMs = 30_000,
}: UseGeolocationOptions = {}) {
  const isSupported = typeof navigator !== 'undefined' && 'geolocation' in navigator
  const [status, setStatus] = useState<GeoStatus>(isSupported ? 'idle' : 'unavailable')
  const [fix, setFix] = useState<GeoFix | null>(null)

  // Ignore results that arrive after unmount, or from an older request.
  const latestRequestId = useRef(0)
  useEffect(() => {
    return () => {
      latestRequestId.current = -1
    }
  }, [])

  const locate = useCallback((): Promise<GeoFix | null> => {
    if (!isSupported) {
      setStatus('unavailable')
      return Promise.resolve(null)
    }

    const thisRequestId = ++latestRequestId.current
    setStatus('locating')

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        ({ coords, timestamp }) => {
          const positionFix: GeoFix = {
            lat: coords.latitude,
            lng: coords.longitude,
            accuracyM: Math.round(coords.accuracy),
            timestamp,
          }
          if (latestRequestId.current === thisRequestId) {
            setFix(positionFix)
            setStatus('success')
          }
          resolve(positionFix)
        },
        (positionError) => {
          if (latestRequestId.current === thisRequestId) setStatus(geoFailureFromCode(positionError.code))
          resolve(null)
        },
        { enableHighAccuracy: preferHighAccuracy, timeout: timeoutMs, maximumAge: maxAgeMs },
      )
    })
  }, [isSupported, preferHighAccuracy, timeoutMs, maxAgeMs])

  return { isSupported, status, fix, locate }
}
