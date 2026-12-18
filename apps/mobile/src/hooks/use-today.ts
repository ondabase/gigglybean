import { AppState } from "react-native"
import { useEffect, useState } from "react"

import { toDayNumber } from "@/lib/day"

type Today = {
  day: string
  weekday: string
  dayNumber: number
}

function getToday(): Today {
  const date = new Date()
  return {
    day: date.toLocaleDateString(undefined, {
      month: "long",
      day: "numeric",
    }),
    weekday: date.toLocaleDateString(undefined, {
      weekday: "long",
    }),
    dayNumber: toDayNumber(date),
  }
}

function useToday() {
  const [today, setToday] = useState(getToday)

  useEffect(() => {
    const subscription = AppState.addEventListener("change", state => {
      if (state !== "active") {
        return
      }

      const next = getToday()

      setToday(prev => (
        prev.dayNumber === next.dayNumber
          ? prev
          : next
      ))
    })
    return () => subscription.remove()
  }, [])

  return today
}

export { useToday }
