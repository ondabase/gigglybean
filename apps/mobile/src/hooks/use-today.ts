import { AppState } from "react-native"
import { useEffect, useState } from "react"

type Today = {
  day: string
  weekday: string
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
        prev.day === next.day && prev.weekday === next.weekday
          ? prev
          : next
      ))
    })
    return () => subscription.remove()
  }, [])

  return today
}

export { useToday }
