/**
 * Asks the browser not to evict our IndexedDB data under storage pressure.
 * Returns true when persistence is granted or already active.
 */
export async function requestPersistentStorage(): Promise<boolean> {
  if (!navigator.storage?.persist) return false
  if (await navigator.storage.persisted()) return true
  return navigator.storage.persist()
}

/** Used and available storage in bytes, shown in Settings later. */
export async function getStorageEstimate(): Promise<StorageEstimate | undefined> {
  return navigator.storage?.estimate?.()
}
