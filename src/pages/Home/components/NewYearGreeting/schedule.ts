// End of January 10 in Bahia (UTC−3), exclusive.
export const GREETING_END = Date.parse('2027-01-11T00:00:00-03:00')
export const GREETING_DURATION = 5000

export function isNewYearGreetingActive(now = Date.now()) {
  return now < GREETING_END
}