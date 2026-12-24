import { lazy, Suspense, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/integrations/supabase/client'
import { ChevronLeft, ChevronRight, Pause, Play, Presentation } from 'lucide-react'
import styles from './middle.module.css'
import earth from '../../../../assets/earth-photos.jpg'
import { useLanguage } from '@/contexts/LanguageContext'

const PresentationMode = lazy(() => import('../PresentationMode').then(module => ({ default: module.PresentationMode })))

interface NewsArticle {
  id: string
  title: string
  content: string
  photo1_url: string | null
  photo2_url: string | null
  photo3_url: string | null
  cover_photo_number: number
  news_position: string
  archive_number: number
}

const stripHtml = (html: string): string => {
  if (!html) return ''
  const withoutTags = html.replace(/<[^>]*>/g, ' ')
  const txt = document.createElement('textarea')
  txt.innerHTML = withoutTags
  return txt.value.replace(/\s+/g, ' ').trim()
}

export function Middle() {
  const { t } = useLanguage()
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [showPresentation, setShowPresentation] = useState(false)

  useEffect(() => {
    fetchNews()

    const refreshVisibleNews = () => {
      if (document.visibilityState === 'visible') void fetchNews()
    }
    window.addEventListener('focus', refreshVisibleNews)
    document.addEventListener('visibilitychange', refreshVisibleNews)
    const refreshInterval = window.setInterval(refreshVisibleNews, 30000)

    return () => {
      window.removeEventListener('focus', refreshVisibleNews)
      document.removeEventListener('visibilitychange', refreshVisibleNews)
      window.clearInterval(refreshInterval)
    }
  }, [])

  useEffect(() => {
    if (!isPlaying || newsArticles.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % newsArticles.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isPlaying, newsArticles.length])

  const fetchNews = async () => {
    try {
      const { data, error } = await supabase
        .from('news')
        .select('id,title,content,photo1_url,photo2_url,photo3_url,cover_photo_number,news_position,archive_number')
        .in('news_position', ['News1', 'News2', 'News3'])
        .order('created_at', { ascending: false })

      if (error) throw error

      setNewsArticles(data || [])
    } catch (error) {
      console.error('Erro ao carregar notícias:', error)
    } finally {
      setLoading(false)
    }
  }

  const getCoverImageUrl = (article: NewsArticle) => {
    switch (article.cover_photo_number) {
      case 2:
        return article.photo2_url
      case 3:
        return article.photo3_url
      default:
        return article.photo1_url
    }
  }

  const getNewsRoute = (article: NewsArticle) => {
    return `/News/${article.archive_number}`
  }

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + newsArticles.length) % newsArticles.length)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % newsArticles.length)
  }

  const handleDotClick = (index: number) => {
    setCurrentIndex(index)
  }

  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev)
  }

  const fallbackImages = [
    '../../../../components/Figures/news1.png',
    '../../../../components/Figures/news2.png',
    '../../../../components/Figures/news3.png'
  ]

  if (loading) {
    return <div className={styles.loading}>{t('news.loading')}</div>
  }

  const displayArticles = newsArticles.length > 0 ? newsArticles : []
  const currentArticle = displayArticles[currentIndex]

  return (
    <div className={styles.middleWrapper}>
      {/* Desktop: News on left, static text center, earth right */}
      {/* Mobile: Phrase+Earth section, then news section */}
      
      {/* Static phrase section with Earth on mobile */}
      <div className={styles.phraseSection}>
        <div className={styles.static}>
          <strong>Earth</strong>
          <h1>is our Goal</h1>
          <div className={styles.enjoy}>
            <h1>Enjoy our best solutions for </h1>
            <strong>scientific</strong>
            <h1>and trade proposals</h1>
          </div>
        </div>
        
        {/* Earth image - visible beside phrase on mobile, separate on desktop */}
        <div className={styles.earthMobile}>
          <img src={earth} alt="Earth" className={styles.earthImageMobile} loading="lazy" decoding="async" />
        </div>
      </div>

      {/* News carousel section */}
      <div className={styles.carouselContainer}>
        {currentArticle && (
          <Link to={getNewsRoute(currentArticle)} className={styles.newsLink}>
            <div className={styles.newsCard}>
              <div className={styles.imageWrapper}>
                <img 
                  src={getCoverImageUrl(currentArticle) || fallbackImages[currentIndex % 3]} 
                  alt={currentArticle.title}
                  className={styles.newsImage}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className={styles.newsContent}>
                <h2 className={styles.newsTitle}>{currentArticle.title}</h2>
                <p className={styles.newsDescription}>
                  {stripHtml(currentArticle.content).substring(0, 150)}...
                </p>
              </div>
            </div>
          </Link>
        )}

        {displayArticles.length > 1 && (
          <>
            <button 
              onClick={handlePrevious} 
              className={`${styles.navButton} ${styles.navButtonLeft}`}
              aria-label={t('news.previous')}
            >
              <ChevronLeft size={32} />
            </button>

            <button 
              onClick={handleNext} 
              className={`${styles.navButton} ${styles.navButtonRight}`}
              aria-label={t('news.next')}
            >
              <ChevronRight size={32} />
            </button>

            <div className={styles.controls}>
              <div className={styles.dots}>
                {displayArticles.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleDotClick(index)}
                    className={`${styles.dot} ${index === currentIndex ? styles.dotActive : ''}`}
                    aria-label={`${t('news.goTo')} ${index + 1}`}
                  />
                ))}
              </div>
              <button 
                onClick={togglePlayPause} 
                className={styles.playPauseButton}
                aria-label={isPlaying ? t('news.pause') : t('news.play')}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                <span>{isPlaying ? t('news.stop') : t('news.start')}</span>
              </button>
            </div>
          </>
        )}

        <Link to="/News/Archive" className={styles.archiveLink}>
          {t('news.viewAll')}
        </Link>

        <button
          type="button"
          className={styles.presentationButton}
          onClick={() => setShowPresentation(true)}
        >
          <Presentation size={18} />
          {t('news.presentationMode')}
        </button>
      </div>

      {showPresentation && <Suspense fallback={<div role="status">{t('news.loading')}</div>}><PresentationMode onClose={() => setShowPresentation(false)} /></Suspense>}

      {/* Earth image - desktop only */}
      <div className={styles.earthContainer}>
        <img src={earth} alt="Earth" className={styles.earthImage} loading="lazy" decoding="async" />
      </div>
    </div>
  )
}
