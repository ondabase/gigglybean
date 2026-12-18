import Storage from "expo-sqlite/kv-store"

import { useSyncExternalStore } from "react"

const FAVORITES_KEY = "favorite-jokes"

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function notify() {
  listeners.forEach(listener => listener())
}

let cachedRaw: string | null = null
let cachedIds: Array<string> = []

function parse(raw: string | null): Array<string> {
  if (raw === null || raw === "") {
    return []
  }
  try {
    const value: unknown = JSON.parse(raw)
    return Array.isArray(value)
      ? value.filter((id): id is string => typeof id === "string")
      : []
  }
  catch {
    return []
  }
}

function getFavoriteIds() {
  const raw = Storage.getItemSync(FAVORITES_KEY)
  if (raw !== cachedRaw) {
    cachedRaw = raw
    cachedIds = parse(raw)
  }
  return cachedIds
}

function saveFavoriteIds(ids: Array<string>) {
  Storage.setItemSync(FAVORITES_KEY, JSON.stringify(ids))
  notify()
}

function isFavorite(id: string) {
  return getFavoriteIds().includes(id)
}

function toggleFavorite(id: string) {
  const ids = getFavoriteIds()
  saveFavoriteIds(
    ids.includes(id)
      ? ids.filter(current => current !== id)
      : [id, ...ids],
  )
}

function useFavoriteIds() {
  return useSyncExternalStore(subscribe, getFavoriteIds)
}

function useIsFavorite(id: string) {
  return useSyncExternalStore(subscribe, () => isFavorite(id))
}

export {
  isFavorite,
  toggleFavorite,
  useFavoriteIds,
  useIsFavorite,
}
