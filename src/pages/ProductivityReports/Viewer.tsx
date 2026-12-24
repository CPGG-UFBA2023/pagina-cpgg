import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Download } from 'lucide-react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { useLanguage } from '@/contexts/LanguageContext'
import { supabase } from '@/integrations/supabase/client'
import { bienniumLabel, reportFileName, signedReportUrl, type ProductivityReport } from '@/lib/productivityReports'
import { pdfjsLib } from './pdfCover'
import { useHeaderOffset } from './useHeaderOffset'
import styles from './ProductivityReports.module.css'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function ProductivityReportViewer() {
  const { id } = useParams()
  const { t } = useLanguage()
  const headerOffset = useHeaderOffset()
  const [report, setReport] = useState<ProductivityReport | null>(null)
  const [viewUrl, setViewUrl] = useState('')
  const [downloadUrl, setDownloadUrl] = useState('')
  const [status, setStatus] = useState<'loading' | 'ready' | 'missing' | 'error'>('loading')
  const pagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let active = true
    setStatus('loading')
    ;(async () => {
      if (!id || !UUID.test(id)) return setStatus('missing')
      const { data, error } = await supabase
        .from('productivity_reports')
        .select('id, start_year, end_year, title, pdf_path, cover_path')
        .eq('id', id)
        .maybeSingle()
      if (!active) return
      if (error) return setStatus('error')
      if (!data) return setStatus('missing')
      try {
        const [view, download] = await Promise.all([
          signedReportUrl(data.pdf_path),
          signedReportUrl(data.pdf_path, reportFileName(data)),
        ])
        if (!active) return
        setReport(data)
        setViewUrl(view)
        setDownloadUrl(download)
      } catch {
        if (active) setStatus('error')
      }
    })()
    return () => { active = false }
  }, [id])

  // Pages are drawn only when they come near the screen, so long reports open fast.
  useEffect(() => {
    const container = pagesRef.current
    if (!viewUrl || !container) return
    let cancelled = false
    let observer: IntersectionObserver | undefined
    container.innerHTML = ''

    ;(async () => {
      try {
        const pdf = await pdfjsLib.getDocument({ url: viewUrl }).promise
        const first = await pdf.getPage(1)
        if (cancelled) return
        const base = first.getViewport({ scale: 1 })
        const width = Math.min(container.clientWidth || 900, 1000)

        observer = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return
            const canvas = entry.target as HTMLCanvasElement
            observer?.unobserve(canvas)
            void (async () => {
              const page = await pdf.getPage(Number(canvas.dataset.page))
              if (cancelled) return
              const size = page.getViewport({ scale: 1 })
              const viewport = page.getViewport({ scale: (width / size.width) * Math.min(window.devicePixelRatio || 1, 2) })
              canvas.width = viewport.width
              canvas.height = viewport.height
              canvas.style.aspectRatio = `${size.width} / ${size.height}`
              const context = canvas.getContext('2d')
              if (context) await page.render({ canvasContext: context, viewport }).promise
            })()
          })
        }, { root: container.closest('main'), rootMargin: '1200px 0px' })

        for (let number = 1; number <= pdf.numPages; number++) {
          const canvas = document.createElement('canvas')
          canvas.className = styles.pageCanvas
          canvas.dataset.page = String(number)
          canvas.style.width = `${width}px`
          canvas.style.aspectRatio = `${base.width} / ${base.height}`
          container.appendChild(canvas)
          observer.observe(canvas)
        }
        setStatus('ready')
      } catch (error) {
        console.error('Erro ao abrir o relatório:', error)
        if (!cancelled) setStatus('error')
      }
    })()

    return () => {
      cancelled = true
      observer?.disconnect()
    }
  }, [viewUrl])

  return (
    <div className={styles.page}>
      <Header />
      <main className={`${styles.main} productivity-reports-page`} style={{ paddingTop: headerOffset }}>
        <div className={styles.toolbar}>
          <Link to="/productivity-reports" className={styles.back}>
            <ArrowLeft size={16} /> {t('reports.back')}
          </Link>
          {downloadUrl && (
            <a href={downloadUrl} className={styles.download}>
              <Download size={18} /> {t('reports.download')}
            </a>
          )}
        </div>

        <div className={styles.heading}>
          <h1>{t('reports.title')}</h1>
          {report && <p>{t('reports.biennium')} {bienniumLabel(report)}</p>}
        </div>

        {status === 'loading' && <p className={styles.state}>{t('reports.loading')}</p>}
        {status === 'missing' && <p className={styles.state}>{t('reports.missing')}</p>}
        {status === 'error' && (
          <p className={styles.state}>
            {t('reports.error')}{' '}
            {viewUrl && <a href={viewUrl} target="_blank" rel="noreferrer">{t('reports.openNewTab')}</a>}
          </p>
        )}

        <div ref={pagesRef} className={styles.pages} />
      </main>
      <Footer />
    </div>
  )
}
