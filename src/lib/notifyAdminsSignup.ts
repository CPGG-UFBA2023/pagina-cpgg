import { supabase } from '@/integrations/supabase/client'

/** Avisa a administração do CPGG sobre um novo cadastro. Falhas não bloqueiam o cadastro. */
export function notifyAdminsSignup(userId?: string | null) {
  if (!userId) return
  supabase.functions.invoke('notify-admins-signup', { body: { user_id: userId } }).catch(() => {})
}
