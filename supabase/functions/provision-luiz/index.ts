import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const EMAIL = "lccgomes@ufba.br";
Deno.serve(async () => {
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: profile, error: pe } = await admin.from("user_profiles").select("id,user_id,full_name").eq("full_name", "Luiz Cesar Correa Gomes").single();
  if (pe || !profile) return Response.json({ ok: false, error: "profile" }, { status: 404 });
  if (profile.user_id) return Response.json({ ok: true, already_provisioned: true });
  const { data, error } = await admin.auth.admin.createUser({
    email: EMAIL, password: Deno.env.get("LUIZ_TEMP_PASSWORD")!, email_confirm: true,
    user_metadata: { full_name: profile.full_name, must_change_password: true },
  });
  if (error || !data.user) return Response.json({ ok: false, error: error?.message }, { status: 500 });
  const { error: le } = await admin.from("user_profiles").update({ user_id: data.user.id, email: EMAIL }).eq("id", profile.id);
  return Response.json({ ok: !le, account_created: true, linked: !le, link_error: le?.message });
});
