import { Camera, Image as ImageIcon, RefreshCw, Trash2 } from 'lucide-react'
import { useState, type ChangeEvent } from 'react'
import { useCamera } from '../hooks/useCamera'
import { useObjectUrl } from '../hooks/useObjectUrl'
import { downscaleImage } from '../utils/image'
import { secondaryButtonClass } from './formStyles'

interface PhotoPickerProps {
  photo?: Blob
  onPhotoChange: (photo?: Blob) => void
}

interface FileButtonProps {
  label: string
  icon: typeof Camera
  /** Opens the phone camera app instead of the photo library. */
  opensPhoneCamera?: boolean
  onFileSelected: (file: File) => void
}

/** A button that opens the file picker. A label, so no programmatic click is needed (iOS). */
function FileButton({ label, icon: Icon, opensPhoneCamera, onFileSelected }: FileButtonProps) {
  function handleFileInputChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0]
    event.target.value = '' // lets the same file be picked twice in a row
    if (selectedFile) onFileSelected(selectedFile)
  }

  return (
    <label className={`${secondaryButtonClass} cursor-pointer`}>
      <Icon aria-hidden className="size-5" />
      {label}
      <input
        type="file"
        accept="image/*"
        capture={opensPhoneCamera ? 'environment' : undefined}
        onChange={handleFileInputChange}
        className="sr-only"
      />
    </label>
  )
}

/**
 * Catch photo. Uses the live camera when it is available. If the camera is
 * blocked or missing, "Take photo" becomes a file input that opens the phone
 * camera app directly, so a photo can always be added.
 */
export default function PhotoPicker({ photo, onPhotoChange }: PhotoPickerProps) {
  const { isSupported, status, bindVideo, startCamera, stopCamera, capturePhoto } = useCamera()
  const previewUrl = useObjectUrl(photo)
  const [errorMessage, setErrorMessage] = useState<string>()

  const isCameraBlocked = !isSupported || status === 'denied' || status === 'unavailable'
  const isCameraOpen = status === 'starting' || status === 'live'

  async function handleFileSelected(file: File) {
    setErrorMessage(undefined)
    try {
      onPhotoChange(await downscaleImage(file))
    } catch {
      setErrorMessage('That photo could not be read. Try a different one.')
    }
  }

  async function handleCaptureClick() {
    setErrorMessage(undefined)
    try {
      const capturedPhoto = await capturePhoto()
      if (capturedPhoto) {
        stopCamera()
        onPhotoChange(capturedPhoto)
      }
    } catch {
      setErrorMessage('Could not take the photo. Try again.')
    }
  }

  return (
    <section aria-labelledby="photo-heading">
      <h2 id="photo-heading" className="mb-1.5 text-sm font-medium">
        Photo
      </h2>

      {isCameraOpen ? (
        <div className="space-y-3">
          <video
            ref={bindVideo}
            aria-label="Camera preview"
            className="aspect-[4/3] max-h-[60dvh] w-full rounded-2xl bg-loch-900 object-cover"
          />
          <div className="grid grid-cols-2 gap-3">
            <button type="button" className={secondaryButtonClass} onClick={() => stopCamera()}>
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCaptureClick}
              disabled={status !== 'live'}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lure-500 px-5 font-semibold text-white hover:bg-lure-600 disabled:opacity-60"
            >
              <Camera aria-hidden className="size-5" />
              Capture
            </button>
          </div>
        </div>
      ) : previewUrl ? (
        <div className="space-y-3">
          <img src={previewUrl} alt="Your catch" className="aspect-[4/3] max-h-[60dvh] w-full rounded-2xl object-cover" />
          <div className="grid grid-cols-2 gap-3">
            {isCameraBlocked ? (
              <FileButton label="Retake" icon={RefreshCw} opensPhoneCamera onFileSelected={handleFileSelected} />
            ) : (
              <button type="button" className={secondaryButtonClass} onClick={() => void startCamera()}>
                <RefreshCw aria-hidden className="size-5" />
                Retake
              </button>
            )}
            <button type="button" className={secondaryButtonClass} onClick={() => onPhotoChange(undefined)}>
              <Trash2 aria-hidden className="size-5" />
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {isCameraBlocked ? (
            <FileButton label="Take photo" icon={Camera} opensPhoneCamera onFileSelected={handleFileSelected} />
          ) : (
            <button type="button" className={secondaryButtonClass} onClick={() => void startCamera()}>
              <Camera aria-hidden className="size-5" />
              Take photo
            </button>
          )}
          <FileButton label="Choose photo" icon={ImageIcon} onFileSelected={handleFileSelected} />
        </div>
      )}

      {status === 'denied' && (
        <p className="mt-2 text-sm text-loch-600 dark:text-loch-200">
          Camera access is blocked, so the phone camera app is used instead. You can allow the camera in your browser
          settings.
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-300">
          The camera could not start. It may be in use by another app.
        </p>
      )}
      {errorMessage && (
        <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-300">
          {errorMessage}
        </p>
      )}
    </section>
  )
}
