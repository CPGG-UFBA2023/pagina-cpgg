import { supabase } from '@/integrations/supabase/client'

export const REPORTS_BUCKET = 'productivity-reports'

export interface ProductivityReport {
  id: string
  start_year: number
  end_year: number
  title: string
  pdf_path: string
  cover_path: string | null
}

export function bienniumLabel(report: Pick<ProductivityReport, 'start_year' | 'end_year'>) {
  return `${report.start_year}–${report.end_year}`
}

export function reportLinkPath(id: string) {
  return `/productivity-reports/${id}`
}

export function reportFileName(report: Pick<ProductivityReport, 'start_year' | 'end_year'>) {
  return `Relatorio-de-Produtividade-CPGG-${report.start_year}-${report.end_year}.pdf`
}

/** Returns an error message, or null when the biennium is valid and not yet used. */
export function bienniumError(startYear: number, endYear: number, existing: Array<Pick<ProductivityReport, 'start_year' | 'end_year'>>) {
  if (!Number.isInteger(startYear) || !Number.isInteger(endYear) || startYear < 1960 || startYear > 2200) return 'Informe anos válidos.'
  if (endYear <= startYear) return 'O ano final deve ser maior que o ano inicial.'
  if (existing.some(r => r.start_year === startYear && r.end_year === endYear)) return `Já existe um relatório para o biênio ${startYear}–${endYear}.`
  return null
}

export async function listReports(): Promise<ProductivityReport[]> {
  const { data, error } = await supabase
    .from('productivity_reports')
    .select('id, start_year, end_year, title, pdf_path, cover_path')
    .order('start_year', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function signedReportUrl(path: string, downloadAs?: string) {
  const { data, error } = await supabase.storage
    .from(REPORTS_BUCKET)
    .createSignedUrl(path, 60 * 60 * 6, downloadAs ? { download: downloadAs } : undefined)
  if (error) throw error
  return data.signedUrl
}
