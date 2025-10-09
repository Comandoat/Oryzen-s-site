# 📦 DÉPENDANCES BACKEND - Guide Installation

## Packages Requis

Ajouter ces dépendances au `package.json` existant :

### Backend Core

```json
{
  "dependencies": {
    "@supabase/supabase-js": "^2.39.0",
    "@supabase/auth-helpers-nextjs": "^0.8.7",
    "xlsx": "^0.18.5"
  },
  "devDependencies": {
    "supabase": "^1.142.0"
  }
}
```

### Installation

```bash
npm install @supabase/supabase-js@^2.39.0 @supabase/auth-helpers-nextjs@^0.8.7 xlsx@^0.18.5
npm install -D supabase@^1.142.0
```

---

## Configuration Supabase CLI (Optionnel)

Pour générer types TypeScript automatiquement :

```bash
# Login Supabase CLI
npx supabase login

# Lier projet
npx supabase link --project-ref <project-id>

# Générer types
npx supabase gen types typescript --project-id <project-id> > lib/database.types.ts
```

---

## Vérification Installation

Créer script test :

```typescript
// scripts/test-backend.ts
import { supabaseAdmin } from './lib/supabase-admin';

async function testConnection() {
  const { data, error } = await supabaseAdmin
    .from('admin_profiles')
    .select('count');
    
  if (error) {
    console.error('❌ Erreur connexion Supabase:', error);
  } else {
    console.log('✅ Connexion Supabase OK');
  }
}

testConnection();
```

Exécuter :

```bash
npx tsx scripts/test-backend.ts
```

---

## Variables Environnement Complètes

Mettre à jour `.env.local` :

```env
# Existant (Frontend)
NEXT_PUBLIC_SITE_URL=https://votre-domaine.com
NODE_ENV=production

# Nouveau (Backend)
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Admin (liste emails autorisés, séparés par virgule)
ADMIN_EMAILS=admin@oryzen.fr,raphael@oryzen.fr

# Optionnel (Notifications)
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/xxx
RESEND_API_KEY=re_xxx
```

---

## Migration Base de Données

### 1. Créer Projet Supabase

1. Aller sur https://supabase.com
2. Créer nouveau projet "Oryzen Production"
3. Région : Europe (eu-central-1) recommandée
4. Plan : Free (peut migrer Pro plus tard)

### 2. Appliquer Schéma SQL

**Méthode SQL Editor (recommandée)**

1. Supabase Dashboard → SQL Editor
2. New Query
3. Copier contenu `supabase/schema.sql`
4. Run (⌘ + Enter)
5. Vérifier succès (toutes tables créées)

**Méthode CLI**

```bash
# Lier projet
npx supabase link --project-ref <project-ref>

# Appliquer migration
npx supabase db push
```

### 3. Vérifier Tables

SQL Editor → exécuter :

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';
```

Devrait retourner 15+ tables dont :
- admin_profiles
- visitor_sessions
- services
- projects
- quotes
- etc.

### 4. Tester RLS

SQL Editor → exécuter :

```sql
SELECT tablename, policyname 
FROM pg_policies 
WHERE schemaname = 'public';
```

Devrait retourner 20+ policies (RLS activé).

---

## Connexion Google OAuth

### 1. Google Cloud Console

1. Aller sur https://console.cloud.google.com/
2. Créer projet "Oryzen Admin"
3. APIs & Services → Identifiants
4. Créer identifiant → ID client OAuth 2.0
5. Type application : Application Web
6. Nom : "Oryzen Admin Panel"
7. Origines autorisées :
   - `http://localhost:3000` (dev)
   - `https://votre-domaine.com` (prod)
8. URI de redirection autorisés :
   - `https://<project-ref>.supabase.co/auth/v1/callback`
9. Créer → Copier Client ID + Client Secret

### 2. Configurer Supabase

1. Supabase Dashboard → Authentication → Providers
2. Trouver "Google"
3. Activer
4. Coller :
   - Client ID (from Google)
   - Client Secret (from Google)
5. Save

### 3. Créer Premier Admin

SQL Editor → exécuter :

```sql
-- Remplacer avec votre email Google
INSERT INTO admin_profiles (id, email, role)
VALUES (
  '00000000-0000-0000-0000-000000000000', -- UUID temporaire
  'votre-email@gmail.com',
  'super_admin'
);
```

**Note** : UUID sera remplacé automatiquement au premier login via trigger.

### 4. Tester Login

1. Démarrer dev : `npm run dev`
2. Aller sur `http://localhost:3000/admin`
3. Cliquer "Se connecter avec Google"
4. Autoriser l'application
5. Redirection vers `/admin/dashboard`

---

## Troubleshooting

### Erreur "Cannot find module @supabase..."

```bash
# Réinstaller dépendances
rm -rf node_modules package-lock.json
npm install
```

### Erreur SQL "relation does not exist"

→ Schéma SQL pas appliqué. Relancer migration.

### Erreur Auth "Invalid OAuth state"

→ Vérifier URI de redirection dans Google Console + Supabase.

### RLS bloque requêtes

→ Vérifier policies créées ou utiliser `supabaseAdmin` (service role).

---

## Commandes Utiles

```bash
# Générer types TypeScript
npx supabase gen types typescript --project-id xxx > lib/database.types.ts

# Reset base de données (DEV uniquement !)
npx supabase db reset

# Créer migration
npx supabase migration new nom_migration

# Dump schéma actuel
npx supabase db dump -f supabase/schema.sql

# Test connexion
npx tsx scripts/test-backend.ts
```

---

## Déploiement Vercel

### Variables Environnement

Vercel Dashboard → Settings → Environment Variables → Ajouter :

| Key | Value | Environment |
|-----|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxx.supabase.co` | Production |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJ...` | Production |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJ...` | Production |
| `ADMIN_EMAILS` | `admin@oryzen.fr` | Production |

### Build Settings

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "installCommand": "npm install",
  "devCommand": "npm run dev",
  "framework": "nextjs"
}
```

### Deploy

```bash
git push origin main
```

Vercel détecte automatiquement et déploie.

---

## Maintenance Post-Installation

### Hebdomadaire

- Vérifier logs erreurs (Supabase Dashboard → Logs)
- Analyser trafic analytics (Dashboard admin)

### Mensuel

- Backup manuel (SQL Editor → Backup All Tables)
- Update dépendances : `npm update`

### Trimestriel

- Audit sécurité (review RLS policies)
- Nettoyage données anciennes (sessions > 90 jours)

---

**Guide complet backend Oryzen**  
**Support** : admin@oryzen.fr
