REVOKE SELECT ON public.visitor_locations FROM anon, authenticated, PUBLIC;
GRANT SELECT (id, city, country, latitude, longitude, visitor_count, created_at, updated_at) ON public.visitor_locations TO anon, authenticated;
GRANT ALL ON public.visitor_locations TO service_role;