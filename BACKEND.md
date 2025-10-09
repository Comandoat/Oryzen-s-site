# 🚀 BACKEND ORYZEN - Documentation Complète

## Vue d'ensemble

Système backend complet avec panel admin pour gérer intégralement le site vitrine Oryzen. Comprend :

- 🔐 Authentification sécurisée (Google OAuth)
- 📊 Analytics visiteurs en temps réel
- 📝 Gestion devis & leads
- 🛠️ Gestion services & tarification
- 🎨 Portfolio management
- ⚙️ Configuration site & système

---

## 📁 Architecture Backend

### Base de données Supabase (15+ tables)

**Tables Analytics**
- `visitor_sessions` - Sessions visiteurs avec tracking complet
- `page_views` - Pages vues détaillées
- `visitor_events` - Events (clics, conversions, etc.)

**Tables Services**
- `services` - Services proposés
- `service_technologies` - Technologies par service
- `service_use_cases` - Cas d'usage avec pricing
- `pricing_rules` - Règles tarification dynamique

**Tables Portfolio**
- `projects` - Projets réalisés
- `project_technologies` - Technologies utilisées
- `project_results` - Métriques/résultats
- `project_media` - Images/vidéos
- `testimonials` - Témoignages clients

**Tables Devis & Leads**
- `quotes` - Devis générés
- `quote_status_history` - Historique statuts
- `contact_submissions` - Formulaires contact

**Tables Admin**
- `admin_profiles` - Profils administrateurs
- `admin_login_logs` - Logs connexions
- `site_settings` - Paramètres site
- `dynamic_content` - Contenu dynamique

### Structure fichiers Backend

```
Sitev1/
├── supabase/
│   └── schema.sql                     # Schéma SQL complet (15+ tables, RLS, triggers)
│
├── lib/
│   ├── supabase-admin.ts              # Client Supabase admin (service role)
│   ├── database.types.ts              # Types TypeScript générés
│   └── analytics.ts                   # Service analytics (tracking visiteurs)
│
├── hooks/
│   └── useAnalytics.ts                # Hook client pour tracking
│
├── middleware.ts                      # Protection routes admin
│
├── app/
│   ├── api/
│   │   └── analytics/
│   │       ├── session/route.ts       # POST tracking session
│   │       ├── page-view/route.ts     # POST tracking page view
│   │       └── event/route.ts         # POST tracking event
│   │
│   └── admin/
│       ├── layout.tsx                 # Layout admin (sidebar + header)
│       ├── page.tsx                   # Redirect vers dashboard
│       ├── login/page.tsx             # Page connexion Google OAuth
│       ├── unauthorized/page.tsx      # Page accès refusé
│       │
│       ├── dashboard/
│       │   └── page.tsx               # Dashboard principal (KPIs temps réel)
│       │
│       ├── quotes/
│       │   └── page.tsx               # Liste devis avec filtres
│       │
│       ├── analytics/                 # Analytics avancées (TODO)
│       ├── contacts/                  # Gestion contacts (TODO)
│       ├── services/                  # CRUD services (TODO)
│       ├── projects/                  # Portfolio management (TODO)
│       ├── content/                   # Configuration site (TODO)
│       └── system/                    # Système (backups, logs) (TODO)
```

---

## 🔐 Authentification & Sécurité

### Configuration Google OAuth

**1. Créer projet Google Cloud Console**

1. Aller sur https://console.cloud.google.com/
2. Créer nouveau projet "Oryzen Admin"
3. Activer Google+ API
4. Créer identifiants OAuth 2.0 :
   - Type: Application Web
   - Origines autorisées: `https://votre-domaine.com`
   - URI de redirection: `https://xxx.supabase.co/auth/v1/callback`

**2. Configurer dans Supabase Dashboard**

1. Aller dans Authentication > Providers
2. Activer Google
3. Coller Client ID et Client Secret
4. Sauvegarder

**3. Variables d'environnement**

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...
ADMIN_EMAILS=admin@oryzen.fr,raphael@oryzen.fr
```

### Row Level Security (RLS)

Toutes les tables ont RLS activé avec policies :

- **Public read** : Services, projets publiés, témoignages actifs
- **Admin full access** : Admins ont accès complet à toutes les tables
- **Insert anonyme** : Analytics et formulaires contact
- **Logs immuables** : Historiques en lecture seule

### Middleware Protection

Toutes les routes `/admin/*` sont protégées :

1. Vérification session Supabase
2. Vérification existence profil admin
3. Logging accès avec IP/user agent
4. Redirection si non autorisé

---

## 📊 Analytics & Tracking

### Système de Tracking

**Fonctionnement**
1. Génération `session_id` unique au premier chargement (localStorage)
2. Tracking automatique page views avec `useAnalytics` hook
3. Events manuels (CTA, formulaires, conversions)
4. Stockage Supabase avec IP, device, browser, OS, UTM params

**Hook useAnalytics**

```typescript
import { useAnalytics } from '@/hooks/useAnalytics';

function MonComposant() {
  const { trackConversion, trackCTAClick, trackFormSubmit } = useAnalytics();
  
  // Tracker conversion devis
  const handleDevisSubmit = () => {
    trackConversion('devis');
  };
  
  // Tracker clic CTA
  const handleCTAClick = () => {
    trackCTAClick('Demander un devis', 'hero_section');
  };
  
  return <button onClick={handleCTAClick}>CTA</button>;
}
```

**API Endpoints**

- `POST /api/analytics/session` - Créer/mettre à jour session visiteur
- `POST /api/analytics/page-view` - Enregistrer page vue
- `POST /api/analytics/event` - Enregistrer event (clic, conversion, etc.)

**Données collectées**

- **Session** : IP, user agent, referrer, UTM params, device/browser/OS, géolocalisation
- **Page view** : Chemin, titre, temps sur page, scroll depth, exit page
- **Events** : Type, catégorie, label, valeur, élément cliqué, metadata

---

## 🎛️ Panel Admin

### Accès

**URL** : `https://votre-domaine.com/admin`

**Login** : Google OAuth (emails autorisés uniquement)

### Dashboard Principal (`/admin/dashboard`)

**KPIs temps réel (30 derniers jours)**
- Visiteurs uniques
- Devis générés
- Taux de conversion
- CA prévisionnel

**Activité récente**
- 5 derniers devis
- 5 derniers contacts

**Actions rapides**
- Voir devis, Analytics, Services, Portfolio

### Gestion Devis (`/admin/quotes`)

**Liste devis**
- Tableau avec filtres statuts (draft, sent, viewed, accepted, rejected, expired)
- Colonnes : N° devis, Client, Projet, Montant, Status, Date
- Export Excel/CSV (TODO)

**Détail devis** (`/admin/quotes/[id]`) - TODO
- Informations client complètes
- Détails projet sélectionné
- Pricing calculé avec confidence score
- **Annotations admin** :
  - Coût interne estimé
  - Marge souhaitée (%)
  - Notes internes
  - Calcul marge réelle
- Historique statuts
- Tracking vues (IP, timestamp, nombre)

**Workflow devis**
1. Client remplit formulaire devis → Status `draft`
2. Admin révise → Status `sent` (email client)
3. Client consulte → Status `viewed` (tracking)
4. Client accepte/refuse → Status `accepted`/`rejected`
5. Expiration automatique si > 30 jours → Status `expired`

### Analytics (`/admin/analytics`) - TODO

**Dashboards**
- Trafic dans le temps (graphique ligne)
- Sources de trafic (pie chart)
- Pages populaires (top 10)
- Géolocalisation (carte + tableau)
- Device breakdown (desktop/mobile/tablet)

**Funnel conversion**
1. Visiteurs
2. Pages vues
3. Engagement (CTA clicks)
4. Form starts
5. Conversions (devis/contact)

**Filtres**
- Date range picker (7j, 30j, 90j, custom)
- UTM source/medium/campaign
- Device type
- Country

### Gestion Services (`/admin/services`) - TODO

**CRUD Services**
- Créer/éditer service
- Champs : Titre, description, icon, catégorie, SEO
- Drag & drop réorganisation
- Toggle actif/inactif

**Technologies par service**
- Nom, niveau (débutant → expert)
- Logo URL, documentation URL
- Display order

**Cas d'usage**
- Titre, description
- Prix min/max
- Délai min/max (semaines)
- Features incluses
- Complexité (simple/standard/complexe)
- Badge "populaire"

**Règles tarification dynamique**
- Base price par type projet
- Multipliers complexité
- Addons features
- Modifiers timeline (urgent = +25%)

### Portfolio Management (`/admin/projects`) - TODO

**CRUD Projets**
- Slug, titre, client, catégorie
- Status (draft/published/archived)
- Featured toggle
- Descriptions (short/full)
- Challenge, solution
- URL projet, date lancement
- Délai livraison (semaines)
- SEO (title, description)

**Technologies utilisées**
- Nom, catégorie (frontend/backend/etc.)
- Display order

**Métriques résultats**
- Metric name ("Trafic organique", "Conversions")
- Valeur avant/après
- % amélioration
- Texte amélioration ("+320%", "-74%")

**Médias**
- Upload images/vidéos
- Alt text, caption
- Featured image principale
- Drag & drop réorganisation

**Témoignages**
- Lier au projet ou standalone
- Client (nom, rôle, company)
- Quote texte
- Rating (1-5 étoiles)
- Avatar URL
- Featured/active toggles

### Configuration Site (`/admin/content`) - TODO

**Settings généraux**
- Site name, description
- Contact email, phone
- SEO defaults (meta title, description)
- Google Analytics ID

**Pricing config**
- Taux horaire base
- Surcharge urgent (%)
- Multipliers complexité

**Notifications**
- Admin email
- Slack webhook URL
- Toggle email notifications

**Contenu dynamique**
- Stats homepage (hero_stats)
- Témoignages homepage
- Badges/certifications
- JSON editor pour flexibilité

### Système (`/admin/system`) - TODO

**Backups**
- Créer backup manuel (export all tables → JSON)
- Liste backups avec download
- Restore backup (confirmation requise)
- Auto-backup quotidien (cron)

**Logs**
- Admin login logs (IP, user agent, timestamp)
- System logs (erreurs, performances)
- Filtres date, admin_id

**Users admin**
- Liste admin profiles
- Rôles (admin, super_admin)
- Last login, login count
- Créer/supprimer admin (super_admin only)

---

## 🔧 Configuration & Déploiement

### Installation

**1. Installer dépendances**

Mettre à jour `package.json` :

```json
{
  "dependencies": {
    "@supabase/supabase-js": "^2.39.0",
    "@supabase/auth-helpers-nextjs": "^0.8.7"
  }
}
```

```bash
npm install @supabase/supabase-js @supabase/auth-helpers-nextjs
```

**2. Créer projet Supabase**

1. Aller sur https://supabase.com
2. Créer nouveau projet
3. Copier URL + Anon Key + Service Role Key

**3. Appliquer schéma SQL**

1. Aller dans Supabase Dashboard → SQL Editor
2. Copier contenu `supabase/schema.sql`
3. Exécuter le script
4. Vérifier 15+ tables créées

**4. Configurer variables environnement**

Ajouter à `.env.local` :

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
ADMIN_EMAILS=admin@oryzen.fr
```

**5. Générer types TypeScript**

```bash
npx supabase gen types typescript --project-id xxx > lib/database.types.ts
```

### Déploiement Vercel

**1. Push code GitHub**

```bash
git add .
git commit -m "feat: backend + panel admin complet"
git push origin main
```

**2. Déployer sur Vercel**

1. Aller sur https://vercel.com
2. Importer projet GitHub
3. Configurer variables environnement (copier depuis .env.local)
4. Déployer

**3. Configurer domaine**

1. Vercel Dashboard → Settings → Domains
2. Ajouter domaine custom
3. Configurer DNS chez OVH :
   - Type A : @ → Vercel IP
   - Type CNAME : www → cname.vercel-dns.com

**4. Tester**

- Site public : `https://votre-domaine.com`
- Panel admin : `https://votre-domaine.com/admin`
- Login avec Google OAuth

### Sécurité Production

**✅ Checklist**

- [ ] RLS activé sur toutes tables Supabase
- [ ] Service Role Key jamais exposée côté client
- [ ] CORS configuré (Supabase Settings → API)
- [ ] Rate limiting API analytics (Vercel Edge Config)
- [ ] Backups automatiques quotidiens
- [ ] Monitoring erreurs (Sentry ou Vercel Analytics)
- [ ] HTTPS forcé (Vercel par défaut)
- [ ] Emails admin validés (liste ADMIN_EMAILS)

---

## 📈 Monitoring & Maintenance

### Monitoring Temps Réel

**Dashboard Supabase**
- Database → Tables (vérifier nouvelles entrées)
- Logs → Requêtes slow (> 1s)
- Auth → Users (admins actifs)

**Vercel Analytics**
- Real-time visitors
- Core Web Vitals
- Edge function logs

### Alertes

**Slack Notifications** (TODO: configurer webhook)

Alertes automatiques :
- Nouveau devis reçu
- Site down (response time > 5s)
- Erreurs critiques backend
- Backup échoué

**Email Notifications**

- Nouveau contact form
- Devis accepté/refusé
- Résumé quotidien (stats jour précédent)

### Maintenance Régulière

**Hebdomadaire**
- Vérifier nouveaux devis/contacts
- Répondre leads qualifiés
- Analyser top pages (optimiser SEO)

**Mensuel**
- Backup manuel supplémentaire
- Audit sécurité (logs admin)
- Nettoyage sessions anciennes (> 90 jours)

**Trimestriel**
- Mise à jour dépendances (`npm update`)
- Test backup restore
- Optimisation requêtes SQL (Supabase Index Advisor)

---

## 🚧 TODO & Extensions Futures

### Phase 2 - Court terme (1-2 semaines)

- [ ] Compléter pages admin manquantes :
  - [ ] `/admin/quotes/[id]` - Détail devis avec annotations
  - [ ] `/admin/analytics` - Dashboards avancés
  - [ ] `/admin/services` - CRUD services
  - [ ] `/admin/projects` - Portfolio management
  - [ ] `/admin/content/settings` - Configuration site

- [ ] Export données :
  - [ ] Export devis Excel/CSV
  - [ ] Export contacts CSV
  - [ ] Export analytics JSON

- [ ] Notifications :
  - [ ] Intégrer Resend (emails)
  - [ ] Webhook Slack
  - [ ] Notifications in-app (badge)

### Phase 3 - Moyen terme (1 mois)

- [ ] Features avancées :
  - [ ] Générateur PDF devis automatique
  - [ ] Signature électronique devis
  - [ ] CRM léger (pipeline leads)
  - [ ] Facturation automatique (Stripe)

- [ ] Analytics AI :
  - [ ] Prédiction conversion (ML model)
  - [ ] Recommandations pricing (optimisation)
  - [ ] Anomaly detection (trafic spam)

- [ ] Automatisations :
  - [ ] Relances automatiques leads
  - [ ] Expiration devis (email 5j avant)
  - [ ] Rapport mensuel auto-généré

### Phase 4 - Long terme (3+ mois)

- [ ] Multi-tenant :
  - [ ] Support plusieurs agences
  - [ ] White-label panel admin
  - [ ] Facturation SaaS

- [ ] API publique :
  - [ ] REST API documentée
  - [ ] Webhooks events
  - [ ] OAuth clients externes

---

## 📞 Support & Ressources

### Documentation Externe

- **Next.js 14** : https://nextjs.org/docs
- **Supabase** : https://supabase.com/docs
- **TypeScript** : https://www.typescriptlang.org/docs/
- **Tailwind CSS** : https://tailwindcss.com/docs

### Contact

- **Email** : admin@oryzen.fr
- **GitHub** : `https://github.com/oryzen/site-backend`

### Licence

Propriétaire © 2024 Oryzen. Tous droits réservés.

---

**Version** : 1.0  
**Dernière mise à jour** : Octobre 2024  
**Auteur** : Équipe Oryzen + Claude 4.5 Sonnet
