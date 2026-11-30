import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { z } from 'npm:zod@3'
import { sendEmail } from '../_shared/smtp-client.ts'

const Body = z.object({ user_id: z.string().uuid() })
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  const parsed = Body.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400)

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const { data: u, error } = await admin.auth.admin.getUserById(parsed.data.user_id)
  if (error || !u?.user) return json({ error: 'not found' }, 404)
  const user = u.user
  // Only fresh sign-ups, and only once per account
  if (Date.now() - new Date(user.created_at).getTime() > 30 * 60 * 1000) return json({ skipped: 'old' })
  if (user.app_metadata?.admin_signup_notified) return json({ skipped: 'already' })
  await admin.auth.admin.updateUserById(user.id, { app_metadata: { ...user.app_metadata, admin_signup_notified: true } })

  const { data: admins } = await admin.from('admin_users').select('email').eq('role', 'coordenacao')
  const to = [...new Set((admins ?? []).map((a) => a.email).filter(Boolean))]
  if (!to.length) return json({ skipped: 'no admins' })

  const m = user.user_metadata ?? {}
  const kind = m.is_technician ? 'Técnico' : m.researcher_route || m.profile_id ? 'Pesquisador' : 'Usuário'
  const rows = [
    ['Nome', m.full_name || '—'], ['E-mail', user.email || '—'], ['Tipo', kind],
    ['Instituição', m.institution || '—'], ['Telefone', m.phone || '—'],
  ].map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(String(v))}</td></tr>`).join('')
  const r = await sendEmail({
    to,
    subject: `Novo cadastro no site do CPGG: ${m.full_name || user.email}`,
    html: `<p>Uma nova pessoa solicitou acesso ao site do CPGG.</p><table cellpadding="4">${rows}</table><p>Os privilégios podem ser ajustados em Adm &gt; Acessos.</p>`,
  })
  return json({ ok: r.success })
})
