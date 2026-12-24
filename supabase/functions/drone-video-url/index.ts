import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'

// Only this home-page video is public. Caller input never selects an object.
Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  const headers = { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  if (request.method !== 'POST') return new Response(JSON.stringify({ error: 'Método não permitido' }), { status: 405, headers })
  try {
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
    const { data, error } = await admin.storage.from('VANT-photos').createSignedUrl('CPGG - DRONE_compressed.mp4', 3600)
    if (error || !data?.signedUrl) throw new Error('Video unavailable')
    return new Response(JSON.stringify({ url: data.signedUrl }), { headers })
  } catch {
    return new Response(JSON.stringify({ error: 'Vídeo temporariamente indisponível' }), { status: 503, headers })
  }
})