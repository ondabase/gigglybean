import Storage from "expo-sqlite/kv-store"

import { useSyncExternalStore } from "react"

import { toDayNumber } from "@/lib/day"
import { jokeOfTheDay } from "@/lib/jokes"

const STREAK_KEY = "daily-joke-streak"

type StreakRecord = {
  count: number
  lastDay: number
}

const EMPTY: StreakRecord = { lastDay: -1, count: 0 }

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

let cachedRaw: string | null = null
let cachedRecord: StreakRecord = EMPTY

function parse(raw: string | null): StreakRecord {
  if (raw === null || raw === "") {
    return EMPTY
  }
  try {
    const value: unknown = JSON.parse(raw)
    if (
      typeof value === "object"
      && value !== null
      && "lastDay" in value
      && "count" in value
      && typeof value.lastDay === "number"
      && typeof value.count === "number"
    ) {
      return {
        lastDay: value.lastDay,
        count: value.count,
      }
    }
    return EMPTY
  }
  catch {
    return EMPTY
  }
}

function getRecord() {
  const raw = Storage.getItemSync(STREAK_KEY)
  if (raw !== cachedRaw) {
    cachedRaw = raw
    cachedRecord = parse(raw)
  }
  return cachedRecord
}

function save(record: StreakRecord) {
  Storage.setItemSync(STREAK_KEY, JSON.stringify(record))
  listeners.forEach(listener => listener())
}

function recordJokeFinished(jokeId: string) {
  const today = toDayNumber()
  if (jokeOfTheDay(today)?.id !== jokeId) {
    return
  }

  const { lastDay, count } = getRecord()
  if (lastDay === today) {
    return
  }

  save({
    lastDay: today,
    count: lastDay === today - 1 ? count + 1 : 1,
  })
}

function resetStreak() {
  Storage.removeItemSync(STREAK_KEY)
  listeners.forEach(listener => listener())
}

function useStreakRecord() {
  return useSyncExternalStore(subscribe, getRecord)
}

function useStreak(today: number) {
  const { lastDay, count } = useStreakRecord()
  return {
    count: lastDay >= today - 1 ? count : 0,
    seenToday: lastDay === today,
  }
}

export {
  recordJokeFinished,
  resetStreak,
  useStreak,
}
