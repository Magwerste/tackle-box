import { useEffect, useState } from 'react'

/** Turns a Blob (such as a stored photo) into a URL for <img src>, and frees it afterwards. */
export function useObjectUrl(blob?: Blob): string | undefined {
  const [url, setUrl] = useState<string>()

  useEffect(() => {
    if (!blob) return
    const objectUrl = URL.createObjectURL(blob)
    // Creating and freeing an object URL is external resource management, so state is set here.
    // oxlint-disable-next-line react/set-state-in-effect
    setUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [blob])

  // A removed blob hides the old URL straight away, without a state update.
  return blob ? url : undefined
}
