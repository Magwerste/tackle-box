import { useCallback, useEffect, useRef, useState } from 'react'
import { cameraFailureFromName, type CameraFailure } from '../utils/deviceErrors'
import { toJpegBlob, type ImageOptions } from '../utils/image'

export type CameraStatus = 'idle' | 'starting' | 'live' | CameraFailure

interface UseCameraOptions extends ImageOptions {
  /** 'environment' is the rear camera, 'user' is the selfie camera. */
  facingMode?: 'environment' | 'user'
}

/**
 * Live camera preview and photo capture.
 *
 * Usage: pass `bindVideo` as the `ref` of a `<video>` element, call `startCamera()` from a tap,
 * then `capturePhoto()` to get a scaled down JPEG Blob ready for Dexie. Call `stopCamera()`
 * (or unmount) to release the camera.
 *
 * When `status` is 'denied' or 'unavailable' the page should fall back to
 * `<input type="file" accept="image/*" capture="environment">` and pass the
 * chosen file through `downscaleImage` from utils/image.
 */
export function useCamera({ facingMode = 'environment', maxEdge, quality }: UseCameraOptions = {}) {
  const isSupported =
    typeof navigator !== 'undefined' && typeof navigator.mediaDevices?.getUserMedia === 'function'
  const [status, setStatus] = useState<CameraStatus>(isSupported ? 'idle' : 'unavailable')

  const streamRef = useRef<MediaStream | null>(null)
  const videoElementRef = useRef<HTMLVideoElement | null>(null)
  const latestStartAttemptId = useRef(0)

  const playStreamInVideo = useCallback((videoElement: HTMLVideoElement, stream: MediaStream) => {
    // iOS only plays inline video that is muted and marked playsInline.
    videoElement.muted = true
    videoElement.playsInline = true
    videoElement.srcObject = stream
    void videoElement.play().catch(() => {})
  }, [])

  /** Pass as `ref` on the video element. Works whether it mounts before or after startCamera(). */
  const bindVideo = useCallback(
    (videoElement: HTMLVideoElement | null) => {
      videoElementRef.current = videoElement
      if (videoElement && streamRef.current) playStreamInVideo(videoElement, streamRef.current)
    },
    [playStreamInVideo],
  )

  const stopCamera = useCallback(() => {
    latestStartAttemptId.current++ // cancels a startCamera() that is still waiting on the permission prompt
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    if (videoElementRef.current) videoElementRef.current.srcObject = null
    setStatus((currentStatus) =>
      currentStatus === 'live' || currentStatus === 'starting' ? 'idle' : currentStatus,
    )
  }, [])

  const startCamera = useCallback(async () => {
    if (!isSupported) {
      setStatus('unavailable')
      return false
    }
    stopCamera()
    const thisStartAttemptId = ++latestStartAttemptId.current
    setStatus('starting')

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: facingMode } },
        audio: false,
      })
      if (latestStartAttemptId.current !== thisStartAttemptId) {
        // Stopped or unmounted while the permission prompt was open.
        stream.getTracks().forEach((track) => track.stop())
        return false
      }
      streamRef.current = stream
      if (videoElementRef.current) playStreamInVideo(videoElementRef.current, stream)
      setStatus('live')
      return true
    } catch (error) {
      if (latestStartAttemptId.current === thisStartAttemptId) {
        setStatus(cameraFailureFromName(error instanceof DOMException ? error.name : ''))
      }
      return false
    }
  }, [isSupported, facingMode, stopCamera, playStreamInVideo])

  /** Grabs the current frame as a scaled JPEG. Null when the camera is not live yet. */
  const capturePhoto = useCallback(async (): Promise<Blob | null> => {
    const video = videoElementRef.current
    if (!video || streamRef.current === null || video.videoWidth === 0) return null
    return toJpegBlob(video, video.videoWidth, video.videoHeight, { maxEdge, quality })
  }, [maxEdge, quality])

  // Release the camera when the page unmounts so the indicator light goes off.
  useEffect(() => stopCamera, [stopCamera])

  return { isSupported, status, bindVideo, startCamera, stopCamera, capturePhoto }
}
