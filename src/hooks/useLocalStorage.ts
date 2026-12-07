import { useCallback, useState } from 'react'

/**
 * useState persisted to LocalStorage. Safe against storage being unavailable
 * (private browsing quotas, sandboxed iframes) — falls back to in-memory state.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? (JSON.parse(stored) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = next instanceof Function ? next(prev) : next
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved))
        } catch {
          // Storage unavailable — keep in-memory value only.
        }
        return resolved
      })
    },
    [key],
  )

  return [value, set] as const
}
