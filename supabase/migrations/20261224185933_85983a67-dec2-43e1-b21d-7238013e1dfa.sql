CREATE TABLE public.productivity_reports (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  start_year integer NOT NULL,
  end_year integer NOT NULL,
  title text NOT NULL,
  pdf_path text NOT NULL,
  cover_path text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT productivity_reports_biennium_unique UNIQUE (start_year, end_year),
  CONSTRAINT productivity_reports_years_valid CHECK (end_year > start_year AND start_year BETWEEN 1960 AND 2200)
);

GRANT SELECT ON public.productivity_reports TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.productivity_reports TO authenticated;
GRANT ALL ON public.productivity_reports TO service_role;

ALTER TABLE public.productivity_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read productivity reports" ON public.productivity_reports FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "permission_insert" ON public.productivity_reports FOR INSERT TO authenticated WITH CHECK (public.can_access('reports'));
CREATE POLICY "permission_update" ON public.productivity_reports FOR UPDATE TO authenticated USING (public.can_access('reports')) WITH CHECK (public.can_access('reports'));
CREATE POLICY "permission_delete" ON public.productivity_reports FOR DELETE TO authenticated USING (public.can_access('reports'));

CREATE TRIGGER update_productivity_reports_updated_at BEFORE UPDATE ON public.productivity_reports FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE POLICY "productivity_reports_read" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'productivity-reports');
CREATE POLICY "access_productivity-reports_insert" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'productivity-reports' AND public.can_access('reports'));
CREATE POLICY "access_productivity-reports_update" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'productivity-reports' AND public.can_access('reports')) WITH CHECK (bucket_id = 'productivity-reports' AND public.can_access('reports'));
CREATE POLICY "access_productivity-reports_delete" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'productivity-reports' AND public.can_access('reports'));

CREATE OR REPLACE FUNCTION public.access_permission_keys()
 RETURNS text[]
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$ SELECT ARRAY['atas','news','photos','calendars','publications','projects','reports','regulations','history','tcc','laboratories','equipment','repository','reservations','people','access']::text[] $function$;

CREATE OR REPLACE FUNCTION public.has_access_permission(_user_id uuid, _permission text)
 RETURNS boolean
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE override_value boolean; admin_role text;
BEGIN
 IF _user_id IS NULL OR NOT (_permission=ANY(public.access_permission_keys())) THEN RETURN false; END IF;
 SELECT allowed INTO override_value FROM public.user_access_permissions WHERE user_id=_user_id AND permission=_permission;
 IF FOUND THEN RETURN override_value; END IF;
 SELECT role INTO admin_role FROM public.admin_users WHERE user_id=_user_id LIMIT 1;
 IF _permission='access' THEN RETURN coalesce(admin_role='coordenacao',false); END IF;
 IF _permission='repository' THEN
 RETURN EXISTS(SELECT 1 FROM public.laiga_repository_access WHERE user_id=_user_id)
 OR EXISTS(SELECT 1 FROM public.technician_profiles WHERE user_id=_user_id)
 OR EXISTS(SELECT 1 FROM public.laboratories l LEFT JOIN public.user_profiles p ON p.user_id=_user_id LEFT JOIN auth.users u ON u.id=_user_id WHERE l.chief_user_id=_user_id OR l.chief_user_id=p.id OR lower(l.chief_alternative_email)=lower(u.email) OR lower(l.chief_name)=lower(p.full_name) OR lower(l.technician_name)=lower(p.full_name));
 END IF;
 IF admin_role='coordenacao' THEN RETURN true; END IF;
 IF _permission IN ('atas','calendars','equipment','people') THEN RETURN coalesce(admin_role='secretaria',false); END IF;
 IF _permission IN ('news','photos','publications','projects','reports','regulations','laboratories','reservations') THEN RETURN coalesce(admin_role IN ('secretaria','ti'),false); END IF;
 RETURN false;
END; $function$;