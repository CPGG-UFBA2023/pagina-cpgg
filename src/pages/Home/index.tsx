import { useLayoutEffect, useState } from 'react'
import earth from '../../assets/earth-photos.jpg'
import { Header } from '../../components/Header/'
import { Footer } from '../../components/Footer/'
import { Middle } from './components/Middle/'
import { VideoSection } from './components/VideoSection/'
import styles from './Home.module.css'
import { NewYearGreeting } from './components/NewYearGreeting'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import { supabase } from '@/integrations/supabase/client'


const droneQueryClient = new QueryClient()

export function Home() {
  return <QueryClientProvider client={droneQueryClient}><HomeContent /></QueryClientProvider>
}

function HomeContent() {
  const [entered, setEntered] = useState(false)
  const [headerOffset, setHeaderOffset] = useState(180)
  useLayoutEffect(() => {
    if (!entered) return
    const header = document.querySelector('header')
    if (!header) return
    const measure = () => setHeaderOffset(Math.ceil(header.getBoundingClientRect().bottom))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    window.addEventListener('resize', measure)
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('home-mission-title')?.focus({ preventScroll: true })
    return () => { observer.disconnect(); window.removeEventListener('resize', measure) }
  }, [entered])
  const drone = useQuery({
    queryKey: ['home-drone-video-url'],
    enabled: !entered,
    queryFn: async () => {
      const { data, error } = await supabase.functions.invoke('drone-video-url')
      if (error || typeof data?.url !== 'string') throw new Error('Vídeo indisponível')
      return data.url as string
    },
    staleTime: 25 * 60 * 1000,
    refetchInterval: 30 * 60 * 1000,
    retry: 1,
  })
  return (
    <div className={`home-page-container ${styles.Container}`}>
      <NewYearGreeting />
      {!entered ? (
        <section className={styles.videoOpening} aria-label="Abertura do CPGG">
          <VideoSection videoUrl={drone.data} unavailable={drone.isError} onRetry={() => { void drone.refetch() }} onEnter={() => setEntered(true)} />
        </section>
      ) : <>
      <Header />
      <section className={styles.opening} style={{ marginTop: headerOffset + 24 }} aria-label="Apresentação do CPGG">
        <section className={styles.earthSection} aria-label="Terra e missão científica">
          <img src={earth} alt="Earth" className={styles.earthImage} decoding="async" />
          <div className={styles.phrase}>
            <h1 id="home-mission-title" tabIndex={-1}><strong>Earth</strong><span>is our Goal</span></h1>
            <p>Enjoy our best solutions for <strong>scientific</strong> and trade proposals</p>
          </div>
        </section>
      </section>
      
      {/* Content Section */}
      <section className={styles.contentSection}>
        <main className={`home-main ${styles.middle}`}>
          <Middle />
        </main>
      </section>
      
      <Footer />
      </>}
    </div>
  )
}
