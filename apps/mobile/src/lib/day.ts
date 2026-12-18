const MS_PER_DAY = 86_400_000

function toDayNumber(date: Date = new Date()) {
  const t = date.getTime()
  const tz = date.getTimezoneOffset()
  return Math.floor((t - tz * 60_000) / MS_PER_DAY)
}

export { toDayNumber }
