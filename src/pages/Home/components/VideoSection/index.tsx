import { useEffect, useRef, useState } from 'react'
import buildingAsset from '@/assets/cpgg-building-aerial.jpg.asset.json'
import { shouldAutoplayDrone, shouldOfferDronePlayback } from './playback'
import styles from './VideoSection.module.css'

interface VideoSectionProps {
  videoUrl?: string
  unavailable?: boolean
  onRetry?: () => void
  onEnter: () => void
}

export function VideoSection({ videoUrl, unavailable, onRetry, onEnter }: VideoSectionProps) {
  const container = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(false)
  const [inView, setInView] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => { setFailed(false); setReady(false) }, [videoUrl])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 })
    if (container.current) observer.observe(container.current)
    const visibility = () => setPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', visibility)
    visibility()
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', visibility) }
  }, [])

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    if (!inView || !pageVisible || active || !shouldAutoplayDrone(connection?.saveData, connection?.effectiveType, window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return
    // Let the page's critical images and scripts finish before requesting the movie.
    let timer: number
    const start = () => { timer = window.setTimeout(() => setActive(true), 1200) }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => { window.removeEventListener('load', start); window.clearTimeout(timer) }
  }, [inView, pageVisible, active])

  useEffect(() => {
    const element = video.current
    if (!element || !active || failed || !videoUrl) return
    if (inView && pageVisible) void element.play().catch(() => { /* Poster and play control remain available. */ })
    else element.pause()
  }, [active, inView, pageVisible, failed, videoUrl])

  return (
    <div ref={container} className={styles.videoContainer} data-testid="drone-section">
      <img className={styles.poster} src={buildingAsset.url} alt="Vista aérea do prédio do CPGG" decoding="async" />
      <video
        ref={video}
        data-testid="drone-video"
        className={styles.video}
        style={{ opacity: ready ? 1 : 0 }}
        preload="none"
        muted
        loop
        playsInline
        onLoadedData={() => setReady(true)}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => { setFailed(true); setPlaying(false) }}
        src={videoUrl}
      >
        Seu navegador não suporta vídeos HTML5.
      </video>
      <div className={styles.overlay}>
        {(failed || unavailable) ? <>
          <span role="status">Vídeo temporariamente indisponível.</span>
          <button type="button" className={styles.playButton} onClick={() => { setFailed(false); video.current?.load(); onRetry?.() }}>Tentar carregar vídeo novamente</button>
        </> : shouldOfferDronePlayback(playing, failed, unavailable) && <button type="button" className={styles.playButton} disabled={!videoUrl} onClick={() => {
          setActive(true)
          const element = video.current
          if (element && videoUrl) {
            element.muted = true
            void element.play().catch(() => {})
          }
        }}>Reproduzir vídeo do prédio</button>}
        <button type="button" className={styles.enterButton} onClick={onEnter}>Clique para entrar <span aria-hidden="true">→</span></button>
      </div>
    </div>
  )
}
