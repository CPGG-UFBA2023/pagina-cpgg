import { expect, test } from 'bun:test'
import { isNewYearGreetingActive } from './schedule'

test('the greeting remains active through January 2 in Bahia', () => {
  expect(isNewYearGreetingActive(Date.parse('2027-01-02T23:59:59.999-03:00'))).toBe(true)
})

test('the greeting stops at midnight on January 3 in Bahia', () => {
  expect(isNewYearGreetingActive(Date.parse('2027-01-03T00:00:00-03:00'))).toBe(false)
  expect(isNewYearGreetingActive(Date.parse('2028-01-01T00:00:00-03:00'))).toBe(false)
})