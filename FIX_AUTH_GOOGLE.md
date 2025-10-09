# 🔧 FIX AUTHENTIFICATION GOOGLE - Guide de Configuration

## ❌ Problème identifié

Après connexion Google, retour à la page login sans authentification.

**Cause** : Callback URL non configurée correctement dans Supabase.

---

## ✅ SOLUTION (3 étapes - 5 minutes)

### 1. Vérifier la configuration Supabase Dashboard

#### A. Callback URLs autorisées

1. **Ouvrir Dashboard** : https://supabase.com/dashboard/project/mecubvnkfsnkpongpety
2. **Aller dans** : `Authentication` > `URL Configuration`
3. **Vérifier "Redirect URLs"** contient :
   ```
   http://localhost:3000/auth/callback
   https://votre-domaine-production.fr/auth/callback
   ```
4. Si manquant, **ajouter** et cliquer **Save**

#### B. Google OAuth Provider

1. **Aller dans** : `Authentication` > `Providers`
2. **Cliquer sur** : Google
3. **Vérifier** :
   - ✅ Enabled : **ON**
   - Client ID : Rempli
   - Client Secret : Rempli
4. **Authorized redirect URI** dans Google Cloud Console doit être :
   ```
   https://mecubvnkfsnkpongpety.supabase.co/auth/v1/callback
   ```

### 2. Configurer Google Cloud Console

1. **Google Cloud Console** : https://console.cloud.google.com/
2. **APIs & Services** > **Credentials**
3. **Éditer OAuth 2.0 Client ID** utilisé pour Oryzen
4. **Authorized redirect URIs** - Vérifier contient :
   ```
   https://mecubvnkfsnkpongpety.supabase.co/auth/v1/callback
   ```
5. **Authorized JavaScript origins** - Vérifier contient :
   ```
   http://localhost:3000
   ```
6. **Save**

### 3. Tester la connexion

```bash
# 1. Redémarrer le serveur
npm run dev

# 2. Ouvrir navigateur
http://localhost:3000/admin/login

# 3. Cliquer "Se connecter avec Google"

# 4. Après autorisation Google, vous devriez être redirigé vers :
# http://localhost:3000/auth/callback?code=xxxxx
# Puis automatiquement vers :
# http://localhost:3000/admin/dashboard
```

---

## 🔍 CHANGEMENTS APPLIQUÉS

### Fichiers créés/modifiés :

1. **`app/auth/callback/route.ts`** (NOUVEAU)
   - Route handler pour gérer le callback OAuth
   - Échange le code contre une session
   - Attend que le trigger Supabase crée le profil admin
   - Redirige vers dashboard

2. **`app/admin/login/page.tsx`** (MODIFIÉ)
   - Callback URL changée : `/admin/dashboard` → `/auth/callback`
   - Meilleure gestion d'erreurs (try/catch)

3. **`middleware.ts`** (MODIFIÉ)
   - Import types : `database.types` → `database.types.generated`
   - Ajout retry logic si profil admin pas encore créé par trigger
   - Exclut `/admin/unauthorized` des vérifications
   - Logging non-bloquant

---

## 🧪 VÉRIFICATIONS

### Étape par étape lors de la connexion :

1. **Click "Se connecter avec Google"**
   - ✅ Redirection vers Google OAuth
   - URL : `https://accounts.google.com/o/oauth2/v2/auth?...`

2. **Autoriser dans Google**
   - ✅ Redirection vers votre app
   - URL : `http://localhost:3000/auth/callback?code=4/...`

3. **Route callback traite le code**
   - ✅ Échange code contre session
   - ✅ Attend 1 seconde (trigger création profil)
   - ✅ Redirige vers `/admin/dashboard`

4. **Middleware vérifie auth**
   - ✅ Session existe
   - ✅ Profil admin existe (ou retry 500ms)
   - ✅ Accès autorisé

5. **Dashboard s'affiche**
   - ✅ Authentifié avec succès !

---

## 🚨 TROUBLESHOOTING

### ❌ Erreur : "Database error saving new user"

**Symptôme** : Lors de connexion Google OAuth :
```
GET /auth/callback?error=server_error&error_code=unexpected_failure
&error_description=Database+error+saving+new+user
```

**Cause** : RLS policies sur `admin_profiles` bloquaient l'INSERT du trigger

**Solution** : ✅ **RÉSOLU** - Migration `fix_admin_profiles_insert_policy` appliquée (2025-10-07)

Vérifier les policies :
```sql
-- Supabase SQL Editor
SELECT policyname, roles, with_check
FROM pg_policies
WHERE tablename = 'admin_profiles' AND cmd = 'INSERT';

-- ✅ Doit afficher 2 policies INSERT :
-- 1. "Service role peut créer des profils admin (trigger)" → service_role
-- 2. "Nouveaux users peuvent créer leur propre profil" → authenticated
```

---

### Erreur : "Redirect URL not allowed"

**Cause** : Callback URL pas dans liste autorisée Supabase

**Solution** :
```bash
# Dashboard Supabase > Authentication > URL Configuration
# Ajouter dans "Redirect URLs" :
http://localhost:3000/auth/callback
```

### Erreur : "Invalid redirect_uri"

**Cause** : Google Cloud Console - URI non autorisée

**Solution** :
```bash
# Google Cloud Console > Credentials > OAuth 2.0 Client
# Ajouter dans "Authorized redirect URIs" :
https://mecubvnkfsnkpongpety.supabase.co/auth/v1/callback
```

### Toujours redirigé vers /admin/unauthorized

**Cause** : Profil admin pas créé automatiquement par trigger

**Solution** :
```sql
-- Vérifier trigger existe :
-- Supabase Dashboard > SQL Editor
SELECT tgname, tgenabled 
FROM pg_trigger 
WHERE tgname = 'on_auth_user_created';

-- Si absent, recréer trigger :
CREATE OR REPLACE FUNCTION handle_new_admin_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO admin_profiles (id, email, full_name, avatar_url, role)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url',
    'admin'
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = COALESCE(EXCLUDED.full_name, admin_profiles.full_name),
    avatar_url = COALESCE(EXCLUDED.avatar_url, admin_profiles.avatar_url),
    last_login = NOW(),
    login_count = admin_profiles.login_count + 1;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_admin_user();
```

### Session créée mais middleware bloque

**Cause** : Délai entre création user et création profil admin

**Solution** : Le middleware fait maintenant 2 tentatives avec 500ms d'attente. Si problème persiste, augmenter délai dans `middleware.ts` :

```typescript
// Ligne ~40 dans middleware.ts
await new Promise(resolve => setTimeout(resolve, 1000)); // 500ms → 1000ms
```

---

## 📊 FLOW COMPLET D'AUTHENTIFICATION

```
┌─────────────────┐
│ User clicks     │
│ "Se connecter"  │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ Supabase Auth: signInWithOAuth     │
│ redirectTo: /auth/callback          │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ Google OAuth Authorization          │
│ (User logs in with Google account)  │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ Redirect to Supabase callback       │
│ URL: /auth/v1/callback?code=...     │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ Supabase processes OAuth            │
│ Creates auth.users entry            │
│ Triggers: handle_new_admin_user()   │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ Trigger creates admin_profiles row  │
│ (id, email, full_name, role:admin)  │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ Redirect to: /auth/callback?code=...│
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ app/auth/callback/route.ts          │
│ - exchangeCodeForSession()           │
│ - Wait 1s for trigger               │
│ - Redirect to /admin/dashboard      │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ middleware.ts                        │
│ - Check session ✓                    │
│ - Check admin_profiles (retry 500ms)│
│ - Log admin access                   │
│ - Allow access ✓                     │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ /admin/dashboard renders             │
│ User authenticated successfully! 🎉  │
└─────────────────────────────────────┘
```

---

## ✅ CHECKLIST POST-FIX

- [ ] Callback URLs ajoutées dans Supabase Dashboard
- [ ] Google OAuth configuré correctement
- [ ] Serveur redémarré (`npm run dev`)
- [ ] Test connexion Google réussi
- [ ] Profil admin créé automatiquement
- [ ] Dashboard accessible après login

---

## 📝 NOTES IMPORTANTES

### Trigger automatique admin_profiles

Le trigger `handle_new_admin_user()` crée automatiquement un profil avec **role = 'admin'** (pas super_admin).

**Pour promouvoir en super_admin** :
```sql
-- Dashboard > Table Editor > admin_profiles
UPDATE admin_profiles 
SET role = 'super_admin' 
WHERE email = 'votre-email@gmail.com';
```

### Sécurité production

En production, mettre à jour les URLs :
```bash
# .env.production
NEXT_PUBLIC_SITE_URL=https://oryzen.fr

# Supabase Dashboard > URL Configuration
# Ajouter :
https://oryzen.fr/auth/callback
https://www.oryzen.fr/auth/callback
```

---

## 🎯 RÉSULTAT ATTENDU

Après ces corrections :

✅ Click "Se connecter avec Google"
✅ Redirection vers Google
✅ Autorisation compte Google
✅ **Redirection vers /auth/callback**
✅ **Puis redirection vers /admin/dashboard**
✅ **Dashboard s'affiche avec user authentifié**

**Plus de boucle infinie sur /admin/login !** 🎉

---

**Fix appliqué le** : 2025-01-07
**Temps de fix** : 5 minutes
**Fichiers modifiés** : 3 (route callback, login page, middleware)
