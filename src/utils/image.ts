/**
 * Photo helpers. Phone cameras produce 3 to 12 MB images, which would fill
 * IndexedDB quickly, so every photo is scaled down and re-encoded as JPEG
 * before it is stored as a Blob.
 */

export interface ImageOptions {
  /** Longest edge in pixels after scaling. Never scales up. */
  maxEdge?: number
  /** JPEG quality from 0 to 1. */
  quality?: number
}

export const DEFAULT_MAX_EDGE = 1600
export const DEFAULT_QUALITY = 0.8

/** Size that fits inside maxEdge, keeping the aspect ratio. Never enlarges. */
export function fitWithin(width: number, height: number, maxEdge: number) {
  const scale = Math.min(1, maxEdge / Math.max(width, height))
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  }
}

/** Draws a video frame or bitmap onto a canvas at the scaled size and encodes it as JPEG. */
export function toJpegBlob(
  source: CanvasImageSource,
  sourceWidth: number,
  sourceHeight: number,
  { maxEdge = DEFAULT_MAX_EDGE, quality = DEFAULT_QUALITY }: ImageOptions = {},
): Promise<Blob> {
  const { width, height } = fitWithin(sourceWidth, sourceHeight, maxEdge)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const canvasContext = canvas.getContext('2d')
  if (!canvasContext) return Promise.reject(new Error('Canvas is not supported'))
  canvasContext.drawImage(source, 0, 0, width, height)

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Could not encode the photo'))),
      'image/jpeg',
      quality,
    )
  })
}

/**
 * Scales down an image file, for example from the file picker fallback used
 * when the camera is denied. createImageBitmap applies the EXIF rotation.
 */
export async function downscaleImage(file: Blob, options?: ImageOptions): Promise<Blob> {
  const bitmap = await createImageBitmap(file)
  try {
    return await toJpegBlob(bitmap, bitmap.width, bitmap.height, options)
  } finally {
    bitmap.close()
  }
}
