/**
 * Pure helpers that turn browser device errors into the small status values
 * the hooks expose. Kept out of the hooks so they can be unit tested in Node.
 */

export type GeoFailure = 'denied' | 'unavailable' | 'timeout'

// GeolocationPositionError codes: 1 PERMISSION_DENIED, 2 POSITION_UNAVAILABLE, 3 TIMEOUT.
export function geoFailureFromCode(code: number): GeoFailure {
  if (code === 1) return 'denied'
  if (code === 3) return 'timeout'
  return 'unavailable'
}

export type CameraFailure = 'denied' | 'unavailable' | 'error'

/** Maps the DOMException name thrown by getUserMedia. */
export function cameraFailureFromName(name: string): CameraFailure {
  switch (name) {
    // SecurityError covers a blocked permissions policy or an insecure (non HTTPS) origin.
    case 'NotAllowedError':
    case 'PermissionDeniedError':
    case 'SecurityError':
      return 'denied'
    case 'NotFoundError':
    case 'DevicesNotFoundError':
    case 'OverconstrainedError':
    case 'TypeError':
      return 'unavailable'
    default:
      return 'error'
  }
}
