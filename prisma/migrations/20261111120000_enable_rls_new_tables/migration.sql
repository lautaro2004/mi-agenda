-- Row-Level Security (deny-all) para las tablas creadas sin habilitarlo.
-- Criterio del proyecto: toda tabla nueva nace con RLS habilitado. Prisma
-- conecta como postgres (BYPASSRLS), así que no cambia nada para la app; solo
-- cierra el acceso por la API REST de Supabase (anon/authenticated).
-- ADITIVA e idempotente: ENABLE ROW LEVEL SECURITY se puede repetir.
ALTER TABLE IF EXISTS "public"."Invitation" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "nexo"."SiteBanner" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "nexo"."SiteLayout" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "nexo"."SiteNav" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "nexo"."WhatsappCampaign" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "nexo"."WhatsappCampaignAttribution" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "nexo"."SiteEvent" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "nexo"."SiteTracking" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "nexo"."SiteSlugRedirect" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "nexo"."SupportTicket" ENABLE ROW LEVEL SECURITY;
