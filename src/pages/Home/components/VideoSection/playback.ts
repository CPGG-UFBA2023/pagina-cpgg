export function shouldAutoplayDrone(saveData = false, effectiveType = '', reducedMotion = false): boolean {
  return !saveData && !reducedMotion && !['slow-2g', '2g', '3g'].includes(effectiveType)
}

export function shouldOfferDronePlayback(playing: boolean, failed = false, unavailable = false): boolean {
  return !playing && !failed && !unavailable
}