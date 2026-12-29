import { lazy, Suspense, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/integrations/supabase/client'
import { ChevronLeft, ChevronRight, Pause, Play, Presentation, ArrowUpRight, Newspaper } from 'lucide-react'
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
  }, [isPlaying, newsArticles.length, currentIndex])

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

  if (loading) {
    return <div className={styles.loading}>{t('news.loading')}</div>
  }

  const displayArticles = newsArticles.length > 0 ? newsArticles : []
  const activeIndex = currentIndex % Math.max(1, displayArticles.length)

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
      <section className={styles.carouselContainer} aria-label={t('news.section')} aria-roledescription="carousel">
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>CPGG · UFBA</span>
          <h2 className={styles.sectionTitle}>{t('news.section')}</h2>
        </div>
        <div className={styles.slides} aria-live={isPlaying ? 'off' : 'polite'}>
          {displayArticles.map((article, index) => (
            <Link key={article.id} to={getNewsRoute(article)}
              className={`${styles.newsLink} ${index === activeIndex ? styles.activeSlide : ''}`}
              aria-hidden={index !== activeIndex} tabIndex={index === activeIndex ? 0 : -1}>
              <article className={styles.newsCard}>
                <div className={styles.imageWrapper}>
                  {getCoverImageUrl(article) ? <img src={getCoverImageUrl(article)!} alt={article.title}
                    className={styles.newsImage} loading="lazy" decoding="async" /> :
                    <div className={styles.noImage}><Newspaper size={48} strokeWidth={1} /><span>CPGG · UFBA</span></div>}
                </div>
                <div className={styles.newsContent}>
                  <span className={styles.articleLabel}>{t('news.highlight')}</span>
                  <h3 className={styles.newsTitle}>{article.title}</h3>
                  <p className={styles.newsDescription}>{stripHtml(article.content)}</p>
                  <span className={styles.readMore}>{t('news.readMore')}<ArrowUpRight size={18} /></span>
                </div>
              </article>
            </Link>
          ))}
          {displayArticles.length === 0 && <p className={styles.empty}>{t('archive.empty')}</p>}
        </div>
        {displayArticles.length > 1 && <div className={styles.controls}>
          <div className={styles.navigation}>
            <button type="button" onClick={handlePrevious} className={styles.navButton} aria-label={t('news.previous')}><ChevronLeft size={20} /></button>
            <span className={styles.counter}>{String(activeIndex + 1).padStart(2, '0')} <span>/ {String(displayArticles.length).padStart(2, '0')}</span></span>
            <button type="button" onClick={handleNext} className={styles.navButton} aria-label={t('news.next')}><ChevronRight size={20} /></button>
          </div>
          <div className={styles.dots}>
            {displayArticles.map((article, index) => <button type="button" key={article.id}
              onClick={() => handleDotClick(index)} className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ''}`}
              aria-label={`${t('news.goTo')} ${index + 1}`} aria-current={index === activeIndex ? 'true' : undefined} />)}
          </div>
          <button type="button" onClick={togglePlayPause} className={styles.playPauseButton} aria-label={isPlaying ? t('news.pause') : t('news.play')}>
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>}
        <div className={styles.newsActions}>
          <Link to="/News/Archive" className={styles.archiveLink}>{t('news.viewAll')}</Link>
          <button type="button" className={styles.presentationButton} onClick={() => setShowPresentation(true)}>
            <Presentation size={17} />{t('news.presentationMode')}
          </button>
        </div>
      </section>

      {showPresentation && <Suspense fallback={<div role="status">{t('news.loading')}</div>}><PresentationMode onClose={() => setShowPresentation(false)} /></Suspense>}

      {/* Earth image - desktop only */}
      <div className={styles.earthContainer}>
        <img src={earth} alt="Earth" className={styles.earthImage} loading="lazy" decoding="async" />
      </div>
    </div>
  )
}
