# 🚀 DÉMARRAGE RAPIDE BACKEND ORYZEN

**Bienvenue dans le système backend Oryzen !** 🎉

Ce guide vous permet de démarrer en **15 minutes**.

---

## ⚡ Quick Start (15 min)

### Étape 1 : Installer dépendances (2 min)

```bash
cd "c:\Users\antoi\Documents\.entreprise\Oryzen\Site\Sitev1"
npm install
```

Nouvelles dépendances installées :
- `@supabase/supabase-js` - Client Supabase
- `@supabase/auth-helpers-nextjs` - Auth Next.js
- `xlsx` - Export Excel
- `supabase` (dev) - CLI Supabase

### Étape 2 : Créer projet Supabase (3 min)

1. Aller sur https://supabase.com → Sign in
2. Cliquer "New Project"
3. Remplir :
   - **Name** : Oryzen Production
   - **Database Password** : (générer secure password)
   - **Region** : Europe (eu-central-1)
   - **Plan** : Free (suffisant pour démarrer)
4. Cliquer "Create new project"
5. Attendre 2-3 min (setup database)

### Étape 3 : Récupérer credentials Supabase (1 min)

Dans Supabase Dashboard :

1. Aller dans **Settings** (icône ⚙️) → **API**
2. Copier :
   - **Project URL** : `https://xxxxxxxxxxxxx.supabase.co`
   - **anon public** key : `eyJhbGciOiJIUzI1NiIsInR...`
   - **service_role** key : `eyJhbGciOiJIUzI1NiIsInR...` (Show + Copy)

### Étape 4 : Configurer .env.local (1 min)

Créer/mettre à jour `.env.local` :

```env
# Frontend (existant)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Backend (nouveau)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Admin (votre email Google)
ADMIN_EMAILS=votre-email@gmail.com
```

**⚠️ Important** : Remplacer `xxxxxxxxxxxxx` par vos vraies valeurs !

### Étape 5 : Appliquer schéma SQL (3 min)

1. Dans Supabase Dashboard → **SQL Editor** (icône </> gauche)
2. Cliquer **New Query**
3. Ouvrir fichier `supabase/schema.sql` (dans VSCode)
4. Copier TOUT le contenu (Ctrl+A, Ctrl+C)
5. Coller dans SQL Editor Supabase
6. Cliquer **Run** (ou Ctrl+Enter)
7. Attendre 10-15 secondes
8. Vérifier succès : "Success. No rows returned"

**Vérification** : Aller dans **Table Editor** (gauche) → Voir 15+ tables

### Étape 6 : Setup Google OAuth (3 min)

**Google Cloud Console**

1. Aller sur https://console.cloud.google.com/
2. Créer nouveau projet "Oryzen Admin"
3. **APIs & Services** → **Credentials**
4. **Create Credentials** → **OAuth client ID**
5. Remplir :
   - **Application type** : Web application
   - **Name** : Oryzen Admin Panel
   - **Authorized JavaScript origins** :
     - `http://localhost:3000`
     - `https://votre-domaine-vercel.vercel.app` (plus tard)
   - **Authorized redirect URIs** :
     - `https://xxxxxxxxxxxxx.supabase.co/auth/v1/callback`
       (Remplacer `xxxxxxxxxxxxx` par votre Project URL)
6. **Create** → Copier **Client ID** + **Client secret**

**Supabase Configuration**

1. Supabase Dashboard → **Authentication** → **Providers**
2. Trouver **Google** → Activer
3. Coller :
   - **Client ID** (from Google)
   - **Client secret** (from Google)
4. **Save**

### Étape 7 : Lancer & Tester (2 min)

```bash
npm run dev
```

Ouvrir navigateur :

1. **Site public** : http://localhost:3000 → ✅ Doit fonctionner
2. **Admin login** : http://localhost:3000/admin → Redirection login
3. Cliquer "Se connecter avec Google"
4. Sélectionner compte Google
5. Si premier login : Erreur "Unauthorized" (normal !)

**Ajouter votre email comme admin**

Retour Supabase → SQL Editor → Nouvelle query :

```sql
-- Remplacer avec VOTRE email Google
INSERT INTO admin_profiles (id, email, role)
VALUES (
  gen_random_uuid(),
  'antoine.capuccio@gmail.com',
  'super_admin'
);
```

Run → Retry login admin → ✅ Devrait marcher !

**🎉 Backend opérationnel !**

---

## 📂 Fichiers Créés

### Configuration (5 fichiers)
- `supabase/schema.sql` - Schéma BDD (15+ tables)
- `lib/supabase-admin.ts` - Client Supabase admin
- `lib/database.types.ts` - Types TypeScript
- `middleware.ts` - Protection routes admin
- `package.json` - Updated avec dépendances

### Analytics (4 fichiers)
- `lib/analytics.ts` - Service tracking visiteurs
- `hooks/useAnalytics.ts` - Hook client tracking
- `app/api/analytics/session/route.ts` - API tracking session
- `app/api/analytics/page-view/route.ts` - API tracking page view
- `app/api/analytics/event/route.ts` - API tracking event

### Panel Admin (9 fichiers)
- `app/admin/layout.tsx` - Layout sidebar + header
- `app/admin/page.tsx` - Redirect dashboard
- `app/admin/login/page.tsx` - Login Google OAuth
- `app/admin/unauthorized/page.tsx` - Accès refusé
- `app/admin/dashboard/page.tsx` - Dashboard KPIs
- `app/admin/quotes/page.tsx` - Liste devis
- `app/admin/analytics/page.tsx` - Analytics (TODO)
- `app/admin/services/page.tsx` - Services (TODO)
- `app/admin/projects/page.tsx` - Portfolio (TODO)
- + 3 autres pages (contacts, content, system)

### Documentation (3 fichiers)
- `BACKEND.md` - Doc complète (600+ lignes)
- `INSTALLATION_BACKEND.md` - Guide installation
- `BACKEND_RECAP.md` - Récapitulatif projet
- `START_HERE_BACKEND.md` - Ce fichier !

**Total** : 25+ nouveaux fichiers

---

## 🎯 Que Faire Maintenant ?

### Test Immédiat (5 min)

**1. Tester tracking analytics**

Ouvrir site public `http://localhost:3000` → Naviguer pages

Vérifier tracking :
- Supabase Dashboard → **Table Editor** → `visitor_sessions`
- Voir nouvelle session créée avec IP, device, browser

**2. Créer test devis**

1. Site public → `/devis`
2. Remplir formulaire
3. Submit
4. Admin → `/admin/quotes`
5. Voir devis créé avec numéro auto (ORY-2024-001)

**3. Explorer dashboard**

- Admin `/admin/dashboard` → Voir KPIs temps réel
- Naviguer sections sidebar (8 sections)
- Voir pages TODO (placeholders prêts)

### Développement Court Terme (1-2 semaines)

**Priority 1 - Compléter pages admin**

Fichiers TODO restants :
- [ ] `/admin/quotes/[id]/page.tsx` - Détail devis + annotations
- [ ] `/admin/analytics/page.tsx` - Dashboards graphiques
- [ ] `/admin/services/page.tsx` - CRUD services
- [ ] `/admin/projects/page.tsx` - Portfolio management
- [ ] `/admin/contacts/page.tsx` - Gestion leads
- [ ] `/admin/content/page.tsx` - Config site
- [ ] `/admin/system/page.tsx` - Backups & logs

**Templates disponibles** : Voir `BACKEND.md` sections correspondantes

**Priority 2 - Features avancées**

- [ ] Export Excel devis (`xlsx` package)
- [ ] Upload images projets (Supabase Storage)
- [ ] Notifications email (Resend)
- [ ] Webhook Slack nouveaux devis

### Extensions Futures (1-3 mois)

- [ ] CRM pipeline leads
- [ ] Génération PDF devis
- [ ] Signature électronique
- [ ] Facturation Stripe
- [ ] Analytics AI (prédiction conversion)

---

## 📚 Documentation Complète

### Lire en priorité

1. **START_HERE_BACKEND.md** (ce fichier) - Quick start
2. **BACKEND_RECAP.md** - Vue d'ensemble projet
3. **BACKEND.md** - Documentation exhaustive
4. **INSTALLATION_BACKEND.md** - Guide installation détaillé

### Chercher infos spécifiques

**Schéma base de données** → `BACKEND.md` section "Base de données Supabase"  
**Configuration OAuth** → `INSTALLATION_BACKEND.md` section "Google OAuth"  
**Utiliser analytics** → `BACKEND.md` section "Analytics & Tracking"  
**Créer pages admin** → `BACKEND.md` section "Panel Admin"  
**Déployer Vercel** → `BACKEND.md` section "Déploiement"  
**Troubleshooting** → `INSTALLATION_BACKEND.md` section "Troubleshooting"

---

## 🆘 Problèmes Courants

### "Cannot find module @supabase..."

```bash
npm install
```

Si persiste : `rm -rf node_modules package-lock.json && npm install`

### Login admin → "Unauthorized"

Vérifier email dans `admin_profiles` :

```sql
SELECT * FROM admin_profiles;
```

Si vide → Ajouter votre email (voir Étape 7)

### Schéma SQL erreurs

Vérifier toutes lignes exécutées :
- Supabase → SQL Editor → History
- Relancer script complet si besoin

### Tracking analytics ne fonctionne pas

1. Vérifier `.env.local` configuré
2. Redémarrer dev server (`npm run dev`)
3. Vérifier console browser (F12) pour erreurs API

### OAuth Google erreurs

- Vérifier URI redirect exacte (https://xxx.supabase.co/auth/v1/callback)
- Vérifier Client ID/Secret copiés correctement
- Vérifier domaines autorisés incluent localhost:3000

---

## 🚀 Commandes Essentielles

```bash
# Développement
npm run dev                    # Lancer dev server (http://localhost:3000)
npm run build                  # Build production
npm run lint                   # Vérifier erreurs TypeScript

# Supabase
npx supabase login             # Login CLI
npx supabase link              # Lier projet
npx supabase gen types typescript --project-id xxx > lib/database.types.ts

# Git
git add .
git commit -m "feat: backend complet"
git push origin main

# Déploiement Vercel (auto après push)
```

---

## 📞 Support

**Questions** : admin@oryzen.fr  
**Documentation** : Lire `BACKEND.md` (600+ lignes)  
**Issues** : Vérifier `INSTALLATION_BACKEND.md` Troubleshooting

---

## ✅ Checklist Démarrage

- [ ] Dépendances installées (`npm install`)
- [ ] Projet Supabase créé
- [ ] Variables `.env.local` configurées
- [ ] Schéma SQL appliqué (15+ tables créées)
- [ ] Google OAuth configuré (Google Cloud + Supabase)
- [ ] Email admin ajouté à `admin_profiles`
- [ ] Dev server lancé (`npm run dev`)
- [ ] Login admin testé (http://localhost:3000/admin)
- [ ] Tracking analytics vérifié (créer session)
- [ ] Test devis créé et visible admin

---

**🎉 Système backend Oryzen opérationnel !**

**Prochaine étape** : Compléter pages admin TODO (1-2 semaines)  
**Documentation** : Lire `BACKEND.md` pour architecture complète

---

**Version** : 1.0.0  
**Créé** : Octobre 2024  
**Technologies** : Next.js 14 + Supabase + TypeScript + Tailwind CSS  
**Design** : Palette beige (#DDD0C8) + gris foncé (#323232)
