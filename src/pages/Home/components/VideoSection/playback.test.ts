import { describe, expect, test } from 'bun:test'
import { shouldAutoplayDrone, shouldOfferDronePlayback } from './playback'

describe('lightweight drone playback', () => {
  test('normal connections keep automatic playback', () => {
    expect(shouldAutoplayDrone(false, '4g', false)).toBe(true)
  })
  test('data saving does not automatically download the video', () => {
    expect(shouldAutoplayDrone(true, '4g', false)).toBe(false)
  })
  test('slow connections keep the lightweight cover until requested', () => {
    for (const speed of ['slow-2g', '2g', '3g']) expect(shouldAutoplayDrone(false, speed, false)).toBe(false)
  })
  test('reduced motion keeps a static cover', () => {
    expect(shouldAutoplayDrone(false, '4g', true)).toBe(false)
  })
  test('blocked or paused playback always offers manual playback', () => {
    expect(shouldOfferDronePlayback(false)).toBe(true)
    expect(shouldOfferDronePlayback(true)).toBe(false)
  })
  test('unavailable video uses retry instead of a broken play control', () => {
    expect(shouldOfferDronePlayback(false, true)).toBe(false)
    expect(shouldOfferDronePlayback(false, false, true)).toBe(false)
  })
})