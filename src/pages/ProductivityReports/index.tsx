import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Link2, Plus, Trash2, Upload } from 'lucide-react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AdminAuthDialog } from '@/components/AdminAuthDialog'
import { EditButtonProjects } from '@/pages/ResearchProjects/components/EditButtonProjects'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { useAccessPermissions } from '@/hooks/useAccessPermissions'
import { useLanguage } from '@/contexts/LanguageContext'
import { supabase } from '@/integrations/supabase/client'
import {
  REPORTS_BUCKET, bienniumError, bienniumLabel, listReports, reportLinkPath, type ProductivityReport,
} from '@/lib/productivityReports'
import { renderPdfCover } from './pdfCover'
import { useHeaderOffset } from './useHeaderOffset'
import styles from './ProductivityReports.module.css'

export function ProductivityReports() {
  const { t } = useLanguage()
  const headerOffset = useHeaderOffset()
  const { toast } = useToast()
  const { permissions } = useAccessPermissions()
  const [reports, setReports] = useState<ProductivityReport[]>([])
  const [covers, setCovers] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [editMode, setEditMode] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [showAdd, setShowAdd] = useState(false)
  const [toDelete, setToDelete] = useState<ProductivityReport | null>(null)
  const [startYear, setStartYear] = useState('')
  const [endYear, setEndYear] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)

  const canEdit = editMode && permissions.reports === true

  const load = useCallback(async () => {
    try {
      const rows = await listReports()
      setReports(rows)
      const paths = rows.map(r => r.cover_path).filter((p): p is string => !!p)
      if (paths.length) {
        const { data } = await supabase.storage.from(REPORTS_BUCKET).createSignedUrls(paths, 60 * 60 * 6)
        const map: Record<string, string> = {}
        data?.forEach(item => { if (item.path && item.signedUrl) map[item.path] = item.signedUrl })
        setCovers(map)
      }
      setStatus('ready')
    } catch (error) {
      console.error('Erro ao carregar relatórios:', error)
      setStatus('error')
    }
  }, [])

  useEffect(() => { void load() }, [load])

  const openAdd = () => {
    const next = reports.length ? Math.max(...reports.map(r => r.end_year)) + 1 : new Date().getFullYear() - 1
    setStartYear(String(next))
    setEndYear(String(next + 1))
    setFile(null)
    setFormError('')
    setShowAdd(true)
  }

  const handleAdd = async (event: React.FormEvent) => {
    event.preventDefault()
    const start = Number(startYear)
    const end = Number(endYear)
    const invalid = bienniumError(start, end, reports)
    if (invalid) return setFormError(invalid)
    if (!file || file.type !== 'application/pdf') return setFormError('Selecione o relatório em PDF.')
    if (file.size > 50 * 1024 * 1024) return setFormError('O PDF deve ter no máximo 50 MB.')

    setSaving(true)
    setFormError('')
    const stamp = Date.now()
    const pdfPath = `${start}-${end}/relatorio-${stamp}.pdf`
    const coverPath = `${start}-${end}/capa-${stamp}.jpg`
    try {
      const cover = await renderPdfCover(file)
      const storage = supabase.storage.from(REPORTS_BUCKET)
      const pdfUpload = await storage.upload(pdfPath, file, { contentType: 'application/pdf' })
      if (pdfUpload.error) throw pdfUpload.error
      const coverUpload = await storage.upload(coverPath, cover, { contentType: 'image/jpeg' })
      if (coverUpload.error) throw coverUpload.error
      const { error } = await supabase.from('productivity_reports').insert({
        start_year: start,
        end_year: end,
        title: `Relatório de Produtividade ${start}–${end}`,
        pdf_path: pdfPath,
        cover_path: coverPath,
      })
      if (error) throw error
      toast({ title: 'Relatório adicionado', description: `Biênio ${start}–${end} publicado.` })
      setShowAdd(false)
      await load()
    } catch (error: any) {
      await supabase.storage.from(REPORTS_BUCKET).remove([pdfPath, coverPath])
      setFormError(error?.message ? `Não foi possível salvar: ${error.message}` : 'Não foi possível salvar o relatório.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!toDelete) return
    setSaving(true)
    const { error } = await supabase.from('productivity_reports').delete().eq('id', toDelete.id)
    if (error) {
      toast({ title: 'Erro', description: 'Não foi possível excluir o relatório.', variant: 'destructive' })
    } else {
      await supabase.storage.from(REPORTS_BUCKET).remove([toDelete.pdf_path, toDelete.cover_path].filter((p): p is string => !!p))
      toast({ title: 'Relatório excluído', description: `Biênio ${bienniumLabel(toDelete)} removido.` })
      await load()
    }
    setSaving(false)
    setToDelete(null)
  }

  const copyLink = async (report: ProductivityReport) => {
    const link = `${window.location.origin}${reportLinkPath(report.id)}`
    try {
      await navigator.clipboard.writeText(link)
      toast({ title: 'Link copiado', description: 'Cole no campo de link do aviso.' })
    } catch {
      toast({ title: 'Link do relatório', description: link })
    }
  }

  return (
    <div className={styles.page}>
      <Header />
      <main className={`${styles.main} productivity-reports-page`} style={{ paddingTop: headerOffset }}>
        <div className={styles.heading}>
          <h1>{t('reports.title')}</h1>
          <p>{t('reports.subtitle')}</p>
        </div>

        {status === 'loading' && <p className={styles.state}>{t('reports.loading')}</p>}
        {status === 'error' && <p className={styles.state}>{t('reports.error')}</p>}
        {status === 'ready' && reports.length === 0 && !canEdit && (
          <div className={styles.state}>
            <FileText size={44} />
            <p>{t('reports.empty')}</p>
          </div>
        )}

        {status === 'ready' && (
          <div className={styles.grid}>
            {canEdit && (
              <button type="button" className={`${styles.cover} ${styles.addCover}`} onClick={openAdd}>
                <Plus size={40} />
                <span>Adicionar biênio</span>
              </button>
            )}
            {reports.map(report => {
              const cover = report.cover_path ? covers[report.cover_path] : undefined
              return (
                <div key={report.id} className={styles.item}>
                  <Link
                    to={reportLinkPath(report.id)}
                    className={styles.cover}
                    aria-label={`${t('reports.biennium')} ${bienniumLabel(report)}`}
                  >
                    {cover
                      ? <img src={cover} alt="" loading="lazy" />
                      : <div className={styles.fallback}><FileText size={48} /></div>}
                    <div className={styles.caption}>
                      <small>{t('reports.biennium')}</small>
                      <strong>{bienniumLabel(report)}</strong>
                    </div>
                  </Link>
                  {canEdit && (
                    <div className={styles.actions}>
                      <Button type="button" size="sm" variant="secondary" onClick={() => copyLink(report)}>
                        <Link2 size={14} className="mr-1" /> Copiar link
                      </Button>
                      <Button type="button" size="sm" variant="destructive" onClick={() => setToDelete(report)}>
                        <Trash2 size={14} className="mr-1" /> Excluir
                      </Button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </main>
      <Footer />

      <EditButtonProjects
        onClick={() => (permissions.reports === true ? setEditMode(true) : setShowLogin(true))}
        isEditMode={canEdit}
        onLogout={() => setEditMode(false)}
      />

      <AdminAuthDialog
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSuccess={() => { setEditMode(true); setShowLogin(false) }}
        requiredRole="any"
        permission="reports"
        title="Login Administrativo - Relatórios de Produtividade"
      />

      <Dialog open={showAdd} onOpenChange={open => { if (!saving) setShowAdd(open) }}>
        <DialogContent className={`productivity-report-dialog ${styles.reportDialog}`}>
          <DialogHeader>
            <DialogTitle>Adicionar relatório</DialogTitle>
            <DialogDescription>A capa é gerada a partir da primeira página do PDF.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAdd} className={`space-y-3 ${styles.reportForm}`}>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="report-start">Ano inicial</Label>
                <Input id="report-start" type="number" value={startYear} required
                  onChange={e => { setStartYear(e.target.value); if (e.target.value.length === 4) setEndYear(String(Number(e.target.value) + 1)) }} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="report-end">Ano final</Label>
                <Input id="report-end" type="number" value={endYear} required onChange={e => setEndYear(e.target.value)} />
              </div>
            </div>
            <input ref={fileInput} type="file" accept="application/pdf" hidden aria-label="Arquivo PDF do relatório"
              onChange={e => { setFile(e.target.files?.[0] ?? null); setFormError('') }} />
            <Button type="button" variant="outline" className="w-full justify-start" onClick={() => fileInput.current?.click()}>
              <Upload size={16} className="mr-2 shrink-0" />
              <span className="truncate">{file ? file.name : 'Selecionar PDF do relatório'}</span>
            </Button>
            {formError && <p className={`text-sm text-destructive ${styles.formError}`}>{formError}</p>}
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" disabled={saving} onClick={() => setShowAdd(false)}>Cancelar</Button>
              <Button type="submit" disabled={saving}>{saving ? 'Enviando…' : 'Adicionar'}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!toDelete} onOpenChange={open => { if (!open && !saving) setToDelete(null) }}>
        <DialogContent className={`productivity-report-dialog ${styles.reportDialog}`}>
          <DialogHeader>
            <DialogTitle>Excluir relatório</DialogTitle>
            <DialogDescription>
              O relatório do biênio {toDelete ? bienniumLabel(toDelete) : ''} será removido do site. Avisos que apontam para ele deixarão de abrir o documento.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" disabled={saving} onClick={() => setToDelete(null)}>Cancelar</Button>
            <Button type="button" variant="destructive" disabled={saving} onClick={handleDelete}>Excluir</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
