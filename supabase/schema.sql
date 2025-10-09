-- =============================================
-- SCHEMA SUPABASE ORYZEN - BASE DE DONNÉES COMPLÈTE
-- Version: 1.0 | Backend + Panel Admin
-- =============================================

-- =============================================
-- EXTENSIONS REQUISES
-- =============================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- Pour recherche full-text

-- =============================================
-- TABLES CORE SYSTÈME & ADMIN
-- =============================================

-- Table profils administrateurs (liée à auth.users)
CREATE TABLE admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'admin' CHECK (role IN ('admin', 'super_admin')),
  last_login TIMESTAMPTZ,
  login_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Logs connexions admin
CREATE TABLE admin_login_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID REFERENCES admin_profiles(id) ON DELETE CASCADE,
  ip_address INET,
  user_agent TEXT,
  login_method TEXT DEFAULT 'google',
  success BOOLEAN DEFAULT true,
  location_data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_admin_login_logs_admin_id ON admin_login_logs(admin_id);
CREATE INDEX idx_admin_login_logs_created_at ON admin_login_logs(created_at DESC);

-- =============================================
-- ANALYTICS & TRACKING VISITEURS
-- =============================================

-- Sessions visiteurs (tracking détaillé)
CREATE TABLE visitor_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT UNIQUE NOT NULL,
  ip_address INET,
  user_agent TEXT,
  referrer TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  device_type TEXT CHECK (device_type IN ('desktop', 'mobile', 'tablet')),
  browser TEXT,
  os TEXT,
  country TEXT,
  city TEXT,
  language TEXT,
  first_visit BOOLEAN DEFAULT true,
  pages_viewed INTEGER DEFAULT 0,
  session_duration INTEGER DEFAULT 0,
  bounced BOOLEAN DEFAULT false,
  converted BOOLEAN DEFAULT false,
  conversion_type TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_visitor_sessions_session_id ON visitor_sessions(session_id);
CREATE INDEX idx_visitor_sessions_created_at ON visitor_sessions(created_at DESC);
CREATE INDEX idx_visitor_sessions_country ON visitor_sessions(country);
CREATE INDEX idx_visitor_sessions_converted ON visitor_sessions(converted);

-- Page views détaillées
CREATE TABLE page_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES visitor_sessions(id) ON DELETE CASCADE,
  page_path TEXT NOT NULL,
  page_title TEXT,
  time_on_page INTEGER,
  scroll_depth INTEGER,
  clicks_count INTEGER DEFAULT 0,
  exit_page BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_page_views_session_id ON page_views(session_id);
CREATE INDEX idx_page_views_page_path ON page_views(page_path);
CREATE INDEX idx_page_views_created_at ON page_views(created_at DESC);

-- Events tracking
CREATE TABLE visitor_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES visitor_sessions(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  event_category TEXT,
  event_label TEXT,
  event_value INTEGER,
  page_path TEXT,
  element_clicked TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_visitor_events_session_id ON visitor_events(session_id);
CREATE INDEX idx_visitor_events_event_type ON visitor_events(event_type);
CREATE INDEX idx_visitor_events_event_category ON visitor_events(event_category);
CREATE INDEX idx_visitor_events_created_at ON visitor_events(created_at DESC);

-- =============================================
-- GESTION SERVICES & TARIFS
-- =============================================

-- Services (développement web, refonte, etc.)
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_description TEXT,
  full_description TEXT,
  icon TEXT,
  category TEXT,
  display_order INTEGER DEFAULT 0,
  featured BOOLEAN DEFAULT false,
  active BOOLEAN DEFAULT true,
  seo_title TEXT,
  seo_description TEXT,
  seo_keywords TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_services_slug ON services(slug);
CREATE INDEX idx_services_active ON services(active);
CREATE INDEX idx_services_display_order ON services(display_order);

-- Technologies par service
CREATE TABLE service_technologies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id UUID REFERENCES services(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  level TEXT CHECK (level IN ('débutant', 'intermédiaire', 'avancé', 'expert')),
  description TEXT,
  logo_url TEXT,
  documentation_url TEXT,
  display_order INTEGER DEFAULT 0
);

CREATE INDEX idx_service_technologies_service_id ON service_technologies(service_id);

-- Cas d'usage par service
CREATE TABLE service_use_cases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id UUID REFERENCES services(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  price_min INTEGER,
  price_max INTEGER,
  delivery_time_min INTEGER,
  delivery_time_max INTEGER,
  features TEXT[],
  complexity TEXT CHECK (complexity IN ('simple', 'standard', 'complexe')),
  popular BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0
);

CREATE INDEX idx_service_use_cases_service_id ON service_use_cases(service_id);

-- Règles tarification dynamique
CREATE TABLE pricing_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id UUID REFERENCES services(id) ON DELETE CASCADE,
  rule_name TEXT NOT NULL,
  rule_type TEXT CHECK (rule_type IN ('base_price', 'complexity_multiplier', 'feature_addon', 'timeline_modifier')),
  conditions JSONB,
  price_impact INTEGER,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_pricing_rules_service_id ON pricing_rules(service_id);
CREATE INDEX idx_pricing_rules_active ON pricing_rules(active);

-- =============================================
-- GESTION RÉALISATIONS / PORTFOLIO
-- =============================================

-- Projets portfolio
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  client_name TEXT,
  client_company TEXT,
  category TEXT,
  status TEXT DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  featured BOOLEAN DEFAULT false,
  short_description TEXT,
  full_description TEXT,
  challenge TEXT,
  solution TEXT,
  project_url TEXT,
  launch_date DATE,
  delivery_time_weeks INTEGER,
  display_order INTEGER DEFAULT 0,
  seo_title TEXT,
  seo_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_projects_slug ON projects(slug);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_featured ON projects(featured);
CREATE INDEX idx_projects_display_order ON projects(display_order);

-- Technologies utilisées par projet
CREATE TABLE project_technologies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  technology_name TEXT NOT NULL,
  technology_category TEXT,
  display_order INTEGER DEFAULT 0
);

CREATE INDEX idx_project_technologies_project_id ON project_technologies(project_id);

-- Métriques/résultats projet
CREATE TABLE project_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  metric_name TEXT NOT NULL,
  value_before TEXT,
  value_after TEXT,
  improvement_percentage INTEGER,
  improvement_text TEXT,
  display_order INTEGER DEFAULT 0
);

CREATE INDEX idx_project_results_project_id ON project_results(project_id);

-- Images/médias projet
CREATE TABLE project_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  media_type TEXT CHECK (media_type IN ('image', 'video', 'screenshot')),
  file_url TEXT NOT NULL,
  alt_text TEXT,
  caption TEXT,
  display_order INTEGER DEFAULT 0,
  featured BOOLEAN DEFAULT false
);

CREATE INDEX idx_project_media_project_id ON project_media(project_id);
CREATE INDEX idx_project_media_featured ON project_media(featured);

-- Témoignages clients
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  client_name TEXT NOT NULL,
  client_role TEXT,
  client_company TEXT,
  quote TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  avatar_url TEXT,
  featured BOOLEAN DEFAULT false,
  active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_testimonials_project_id ON testimonials(project_id);
CREATE INDEX idx_testimonials_featured ON testimonials(featured);
CREATE INDEX idx_testimonials_active ON testimonials(active);

-- =============================================
-- GESTION DEVIS & LEADS
-- =============================================

-- Devis générés
CREATE TABLE quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_number TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'viewed', 'accepted', 'rejected', 'expired')),
  
  -- Informations client
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  client_phone TEXT,
  client_company TEXT,
  
  -- Projet
  project_type TEXT NOT NULL,
  project_complexity TEXT CHECK (project_complexity IN ('simple', 'standard', 'complexe')),
  selected_features TEXT[],
  timeline_preference TEXT CHECK (timeline_preference IN ('urgent', 'standard', 'flexible')),
  budget_range TEXT,
  project_description TEXT,
  
  -- Pricing calculé
  estimated_price INTEGER NOT NULL,
  confidence_score DECIMAL(3,2),
  delivery_time_weeks INTEGER,
  
  -- Tracking
  viewed_at TIMESTAMPTZ,
  view_count INTEGER DEFAULT 0,
  last_viewed_ip INET,
  
  -- Admin annotations
  admin_notes TEXT,
  internal_cost INTEGER,
  margin_percentage INTEGER,
  assigned_to UUID REFERENCES admin_profiles(id),
  
  -- Dates importantes
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_quotes_quote_number ON quotes(quote_number);
CREATE INDEX idx_quotes_status ON quotes(status);
CREATE INDEX idx_quotes_client_email ON quotes(client_email);
CREATE INDEX idx_quotes_created_at ON quotes(created_at DESC);
CREATE INDEX idx_quotes_assigned_to ON quotes(assigned_to);

-- Historique statuts devis
CREATE TABLE quote_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_id UUID REFERENCES quotes(id) ON DELETE CASCADE,
  old_status TEXT,
  new_status TEXT NOT NULL,
  changed_by TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_quote_status_history_quote_id ON quote_status_history(quote_id);
CREATE INDEX idx_quote_status_history_created_at ON quote_status_history(created_at DESC);

-- Formulaires contact
CREATE TABLE contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT DEFAULT 'contact' CHECK (type IN ('contact', 'devis', 'newsletter')),
  
  -- Données client
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  
  -- Projet (si devis)
  project_type TEXT,
  budget_range TEXT,
  timeline TEXT,
  message TEXT,
  
  -- Tracking
  ip_address INET,
  user_agent TEXT,
  referrer TEXT,
  utm_data JSONB,
  
  -- Status & suivi
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'converted', 'closed')),
  admin_notes TEXT,
  assigned_to UUID REFERENCES admin_profiles(id),
  response_sent BOOLEAN DEFAULT false,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_contact_submissions_email ON contact_submissions(email);
CREATE INDEX idx_contact_submissions_status ON contact_submissions(status);
CREATE INDEX idx_contact_submissions_created_at ON contact_submissions(created_at DESC);
CREATE INDEX idx_contact_submissions_assigned_to ON contact_submissions(assigned_to);

-- =============================================
-- CONFIGURATION SITE
-- =============================================

-- Paramètres généraux site
CREATE TABLE site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value TEXT,
  value_type TEXT DEFAULT 'string' CHECK (value_type IN ('string', 'number', 'boolean', 'json')),
  category TEXT,
  description TEXT,
  updated_by UUID REFERENCES admin_profiles(id),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_site_settings_key ON site_settings(key);
CREATE INDEX idx_site_settings_category ON site_settings(category);

-- Contenu dynamique
CREATE TABLE dynamic_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section TEXT NOT NULL,
  content_key TEXT NOT NULL,
  content_value JSONB NOT NULL,
  active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  updated_by UUID REFERENCES admin_profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_dynamic_content_section ON dynamic_content(section);
CREATE INDEX idx_dynamic_content_active ON dynamic_content(active);

-- =============================================
-- TRIGGERS & FONCTIONS
-- =============================================

-- Fonction update timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers pour updated_at
CREATE TRIGGER update_admin_profiles_updated_at 
  BEFORE UPDATE ON admin_profiles 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_visitor_sessions_updated_at 
  BEFORE UPDATE ON visitor_sessions 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_services_updated_at 
  BEFORE UPDATE ON services 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at 
  BEFORE UPDATE ON projects 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_quotes_updated_at 
  BEFORE UPDATE ON quotes 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contact_submissions_updated_at 
  BEFORE UPDATE ON contact_submissions 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_site_settings_updated_at 
  BEFORE UPDATE ON site_settings 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_dynamic_content_updated_at 
  BEFORE UPDATE ON dynamic_content 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Fonction génération numéro devis
CREATE OR REPLACE FUNCTION generate_quote_number()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.quote_number IS NULL OR NEW.quote_number = '' THEN
    NEW.quote_number := 'ORY-' || EXTRACT(YEAR FROM NOW()) || '-' || LPAD((
      SELECT COALESCE(MAX(CAST(SUBSTRING(quote_number FROM 'ORY-\d{4}-(\d+)') AS INTEGER)), 0) + 1
      FROM quotes 
      WHERE quote_number LIKE 'ORY-' || EXTRACT(YEAR FROM NOW()) || '-%'
    )::TEXT, 3, '0');
  END IF;
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger génération numéro devis
CREATE TRIGGER generate_quote_number_trigger 
  BEFORE INSERT ON quotes 
  FOR EACH ROW EXECUTE FUNCTION generate_quote_number();

-- Fonction auto-création profil admin
CREATE OR REPLACE FUNCTION handle_new_admin_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO admin_profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Trigger création profil admin
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_admin_user();

-- =============================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================

-- Activer RLS sur toutes les tables
ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_login_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE visitor_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE visitor_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_use_cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE dynamic_content ENABLE ROW LEVEL SECURITY;

-- Policies: Public read pour contenu site (services, projects, testimonials)
CREATE POLICY "Services publics lisibles"
  ON services FOR SELECT
  USING (active = true);

CREATE POLICY "Projets publiés lisibles"
  ON projects FOR SELECT
  USING (status = 'published');

CREATE POLICY "Témoignages actifs lisibles"
  ON testimonials FOR SELECT
  USING (active = true);

CREATE POLICY "Technologies services publiques lisibles"
  ON service_technologies FOR SELECT
  USING (true);

CREATE POLICY "Cas d'usage services publics lisibles"
  ON service_use_cases FOR SELECT
  USING (true);

CREATE POLICY "Technologies projets publiques lisibles"
  ON project_technologies FOR SELECT
  USING (true);

CREATE POLICY "Résultats projets publics lisibles"
  ON project_results FOR SELECT
  USING (true);

CREATE POLICY "Médias projets publics lisibles"
  ON project_media FOR SELECT
  USING (true);

-- Policies: Admin full access
CREATE POLICY "Admins full access services"
  ON services FOR ALL
  USING (EXISTS (
    SELECT 1 FROM admin_profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Admins full access projects"
  ON projects FOR ALL
  USING (EXISTS (
    SELECT 1 FROM admin_profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Admins full access quotes"
  ON quotes FOR ALL
  USING (EXISTS (
    SELECT 1 FROM admin_profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Admins full access contact_submissions"
  ON contact_submissions FOR ALL
  USING (EXISTS (
    SELECT 1 FROM admin_profiles WHERE id = auth.uid()
  ));

-- Policies: Insert anonyme pour analytics & contacts
CREATE POLICY "Insert anonyme visitor_sessions"
  ON visitor_sessions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Insert anonyme page_views"
  ON page_views FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Insert anonyme visitor_events"
  ON visitor_events FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Insert anonyme contact_submissions"
  ON contact_submissions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Insert anonyme quotes"
  ON quotes FOR INSERT
  WITH CHECK (true);

-- Policies: Admin lecture analytics
CREATE POLICY "Admins lecture visitor_sessions"
  ON visitor_sessions FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM admin_profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Admins lecture page_views"
  ON page_views FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM admin_profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Admins lecture visitor_events"
  ON visitor_events FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM admin_profiles WHERE id = auth.uid()
  ));

-- =============================================
-- DONNÉES INITIALES
-- =============================================

-- Settings par défaut
INSERT INTO site_settings (key, value, value_type, category, description) VALUES
  ('site_name', 'Oryzen', 'string', 'general', 'Nom du site'),
  ('site_description', 'Agence web & IA spécialisée transformation digitale PME', 'string', 'general', 'Description site'),
  ('contact_email', 'contact@oryzen.fr', 'string', 'general', 'Email contact principal'),
  ('contact_phone', '+33 X XX XX XX XX', 'string', 'general', 'Téléphone contact'),
  ('default_meta_title', 'Oryzen - Agence Web & IA France', 'string', 'seo', 'Meta title par défaut'),
  ('default_meta_description', 'Développement web sur mesure, automatisation IA et transformation digitale pour PME', 'string', 'seo', 'Meta description par défaut'),
  ('google_analytics_id', '', 'string', 'seo', 'Google Analytics ID'),
  ('base_hourly_rate', '80', 'number', 'pricing', 'Taux horaire de base (€)'),
  ('urgent_surcharge', '25', 'number', 'pricing', 'Surcharge projets urgents (%)'),
  ('admin_email', 'admin@oryzen.fr', 'string', 'notifications', 'Email admin notifications'),
  ('slack_webhook', '', 'string', 'notifications', 'Slack webhook URL'),
  ('email_notifications', 'true', 'boolean', 'notifications', 'Activer notifications email');

-- Stats homepage par défaut
INSERT INTO dynamic_content (section, content_key, content_value, active, display_order) VALUES
  ('hero_stats', 'projects_count', '{"label": "Projets livrés", "value": "50+", "icon": "Briefcase"}', true, 0),
  ('hero_stats', 'satisfaction_rate', '{"label": "Satisfaction client", "value": "98%", "icon": "Star"}', true, 1),
  ('hero_stats', 'delivery_time', '{"label": "Délai moyen", "value": "15j", "icon": "Clock"}', true, 2),
  ('hero_stats', 'support', '{"label": "Support garanti", "value": "24/7", "icon": "HeadphonesIcon"}', true, 3);
