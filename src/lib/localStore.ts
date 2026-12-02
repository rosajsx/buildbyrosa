import { useSyncExternalStore } from 'react'

const listeners = new Map<string, Set<() => void>>()

/** localStorage-backed external store; server snapshot is always `fallback`. */
export function createLocalStore<T extends string>(
  key: string,
  fallback: T,
  isValid: (v: string | null) => v is T,
) {
  const subscribe = (cb: () => void) => {
    let set = listeners.get(key)
    if (!set) listeners.set(key, (set = new Set()))
    set.add(cb)
    const onStorage = (e: StorageEvent) => {
      if (e.key === key || e.key === null) cb()
    }
    window.addEventListener('storage', onStorage)
    return () => {
      set.delete(cb)
      window.removeEventListener('storage', onStorage)
    }
  }
  const getSnapshot = (): T => {
    const v = localStorage.getItem(key)
    return isValid(v) ? v : fallback
  }
  const getServerSnapshot = (): T => fallback

  const set = (value: T, remove = false) => {
    if (remove) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
    listeners.get(key)?.forEach(cb => cb())
  }

  const useValue = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return { useValue, set }
}
