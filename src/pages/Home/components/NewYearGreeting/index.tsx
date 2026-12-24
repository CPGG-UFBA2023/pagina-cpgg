import { useEffect, useRef, useState } from 'react'
import { GREETING_DURATION, GREETING_END, isNewYearGreetingActive } from './schedule'
import styles from './newYear.module.css'

export function NewYearGreeting() {
  const [visible, setVisible] = useState(() => isNewYearGreetingActive())
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!visible) return
    const timeout = window.setTimeout(() => setVisible(false), Math.min(GREETING_DURATION, Math.max(0, GREETING_END - Date.now())))
    return () => window.clearTimeout(timeout)
  }, [visible])

  useEffect(() => {
    if (!visible || !canvas.current) return
    const element = canvas.current
    const ctx = element.getContext('2d')
    if (!ctx) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0, height = 0, frame = 0, lastBurst = -600
    const particles: { x: number; y: number; vx: number; vy: number; age: number; color: string }[] = []
    const colors = ['#cbb0ff', '#ffd97a', '#f6a5df', '#8fe9ff', '#ffffff']
    const resize = () => {
      width = element.clientWidth
      height = element.clientHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      element.width = width * ratio
      element.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)
    const start = performance.now()
    let previous = start
    const draw = (now: number) => {
      const elapsed = now - start
      const step = Math.min((now - previous) / 16.67, 2)
      previous = now
      ctx.clearRect(0, 0, width, height)
      if (elapsed - lastBurst > 430 && elapsed < 3800) {
        lastBurst = elapsed
        const x = width * (0.12 + Math.random() * 0.76)
        const y = height * (0.12 + Math.random() * 0.6)
        const color = colors[Math.floor(Math.random() * colors.length)]
        for (let i = 0; i < 64; i++) {
          const angle = (i / 64) * Math.PI * 2
          const speed = 1.2 + Math.random() * 3
          particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, color })
        }
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const spark = particles[i]
        spark.age += step
        if (spark.age > 65) { particles.splice(i, 1); continue }
        spark.x += spark.vx * step
        spark.y += spark.vy * step
        spark.vy += 0.035 * step
        ctx.globalAlpha = Math.max(0, 1 - spark.age / 65)
        ctx.strokeStyle = spark.color
        ctx.lineWidth = 1.7
        ctx.beginPath()
        ctx.moveTo(spark.x, spark.y)
        ctx.lineTo(spark.x - spark.vx * 2, spark.y - spark.vy * 2)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      frame = requestAnimationFrame(draw)
    }
    if (!reducedMotion) frame = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize) }
  }, [visible])

  if (!visible) return null
  return (
    <section className={styles.greeting} aria-label="Saudação de Ano-Novo">
      <canvas ref={canvas} className={styles.fireworks} aria-hidden="true" />
      <div className={styles.message}>
        <span className={styles.institution}>CPGG · UFBA</span>
        <h2><span>Feliz</span><strong>2027</strong></h2>
      </div>
      <button type="button" className={styles.skip} onClick={() => setVisible(false)}>Entrar no site</button>
    </section>
  )
}