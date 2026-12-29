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
  const [headerOffset, setHeaderOffset] = useState(180)
  useLayoutEffect(() => {
    const header = document.querySelector('header')
    if (!header) return
    const measure = () => setHeaderOffset(Math.ceil(header.getBoundingClientRect().bottom))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    window.addEventListener('resize', measure)
    return () => { observer.disconnect(); window.removeEventListener('resize', measure) }
  }, [])
  const drone = useQuery({
    queryKey: ['home-drone-video-url'],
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
      <Header />
      
      <section className={styles.opening} style={{ marginTop: headerOffset + 24 }} aria-label="Apresentação do CPGG">
        <div className={styles.videoSection}>
          <VideoSection videoUrl={drone.data} unavailable={drone.isError} onRetry={() => { void drone.refetch() }} />
        </div>
        <section className={styles.earthSection} aria-label="Terra e missão científica">
          <img src={earth} alt="Earth" className={styles.earthImage} decoding="async" />
          <div className={styles.phrase}>
            <h1><strong>Earth</strong><span>is our Goal</span></h1>
            <p>Enjoy our best solutions for <strong>scientific</strong> and trade proposals</p>
          </div>
        </section>
      </section>
      
      {/* Content Section */}
      <section className={styles.contentSection}>
        <main className={`middle ${styles.middle}`}>
          <Middle />
        </main>
      </section>
      
      <Footer />
    </div>
  )
}
