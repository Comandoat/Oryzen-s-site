# 🔧 Guide : Créer un Compte Admin Manuellement

## 📋 Méthodes Disponibles

Il existe **3 méthodes** pour créer un compte admin manuellement :

1. **Via Supabase Dashboard** (⭐ RECOMMANDÉ - Le plus simple)
2. **Via SQL + Dashboard combinés**
3. **Via OAuth Google** (après fix appliqué)

---

## ⭐ MÉTHODE 1 : Supabase Dashboard (RECOMMANDÉ)

### Étape 1 : Créer l'utilisateur

1. **Ouvrir Supabase Dashboard** :
   ```
   https://supabase.com/dashboard/project/mecubvnkfsnkpongpety
   ```

2. **Navigation** :
   ```
   Authentication → Users → Add User (bouton en haut à droite)
   ```

3. **Remplir le formulaire** :
   ```
   Email: votre-email@example.com
   Password: VotreMotDePasseSecurisé123!
   Auto Confirm User: ✅ OUI (cocher cette case)
   ```

4. **Cliquer sur "Create user"**

5. **⚠️ IMPORTANT** : Copier l'**ID de l'utilisateur** affiché (UUID format : `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

### Étape 2 : Créer le profil admin

1. **Dans le même Dashboard** :
   ```
   SQL Editor (menu gauche) → New query
   ```

2. **Coller cette requête SQL** (remplacer les valeurs) :
   ```sql
   -- Remplacer les valeurs entre guillemets
   INSERT INTO admin_profiles (id, email, full_name, role)
   VALUES (
     'COLLER-UUID-USER-ICI',           -- ID copié étape 1.5
     'votre-email@example.com',        -- Même email que user
     'Votre Nom Complet',              -- Votre nom
     'super_admin'                     -- Rôle: super_admin, admin, ou moderator
   );
   ```

3. **Cliquer sur "Run"** (ou Ctrl+Enter)

4. **Vérifier la création** :
   ```sql
   SELECT id, email, full_name, role, created_at
   FROM admin_profiles
   WHERE email = 'votre-email@example.com';
   ```

### ✅ Connexion

Maintenant vous pouvez vous connecter :
```
URL: http://localhost:3000/admin/login
Email: votre-email@example.com
Password: VotreMotDePasseSecurisé123!
```

---

## 🔧 MÉTHODE 2 : SQL + Service Role Key

### Prérequis
Vous devez avoir la **Service Role Key** dans `.env.local`

### Étape 1 : Récupérer Service Role Key

1. **Dashboard Supabase** :
   ```
   Settings → API → Project API keys
   ```

2. **Copier** la clé `service_role` (⚠️ SECRET - ne pas commit)

3. **Ajouter à `.env.local`** :
   ```env
   SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ey...
   ```

### Étape 2 : Créer script Node.js

Créer `scripts/create-admin.js` :
```javascript
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY, // Service role !
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

async function createAdmin() {
  const email = 'admin@oryzen.com';
  const password = 'MotDePasseSecurise123!';
  const fullName = 'Raphael Oryzen';
  
  console.log('🔧 Création utilisateur admin...');
  
  // 1. Créer user dans auth.users
  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email: email,
    password: password,
    email_confirm: true, // Auto-confirmer email
    user_metadata: {
      full_name: fullName
    }
  });
  
  if (authError) {
    console.error('❌ Erreur création user:', authError.message);
    return;
  }
  
  console.log('✅ User créé:', authData.user.id);
  
  // 2. Créer profil admin (normalement fait par trigger, mais on force)
  const { data: profileData, error: profileError } = await supabase
    .from('admin_profiles')
    .insert({
      id: authData.user.id,
      email: email,
      full_name: fullName,
      role: 'super_admin'
    })
    .select()
    .single();
  
  if (profileError) {
    console.error('❌ Erreur création profil:', profileError.message);
    return;
  }
  
  console.log('✅ Profil admin créé:', profileData);
  console.log('\n🎉 Compte admin créé avec succès !');
  console.log(`📧 Email: ${email}`);
  console.log(`🔑 Password: ${password}`);
  console.log(`👤 Role: ${profileData.role}`);
}

createAdmin().catch(console.error);
```

### Étape 3 : Exécuter le script

```powershell
# Installer dotenv si besoin
npm install dotenv

# Exécuter
node scripts/create-admin.js
```

---

## 🌐 MÉTHODE 3 : OAuth Google (après fix)

### Prérequis
- Fix `fix_admin_profiles_insert_policy` appliqué ✅
- Callback URLs configurés dans Supabase Dashboard
- Google OAuth configuré

### Étapes

1. **Configurer Callback URL** (si pas déjà fait) :
   ```
   Dashboard Supabase → Authentication → URL Configuration
   Redirect URLs: http://localhost:3000/auth/callback
   ```

2. **Connexion** :
   ```
   http://localhost:3000/admin/login
   → Cliquer "Connexion avec Google"
   → Autoriser avec compte Google
   ```

3. **Trigger automatique** :
   - Créé dans `auth.users`
   - Trigger `on_auth_user_created` crée profil dans `admin_profiles`
   - Role par défaut : `admin` (pas `super_admin`)

4. **Promouvoir en super_admin** (SQL Editor) :
   ```sql
   UPDATE admin_profiles
   SET role = 'super_admin'
   WHERE email = 'votre-email@gmail.com';
   ```

---

## 🔐 Rôles Disponibles

| Rôle | Permissions | Usage |
|------|-------------|-------|
| **super_admin** | Accès total + gestion admins | Propriétaire site |
| **admin** | Gestion contenus, quotes, projets | Administrateur principal |
| **moderator** | Lecture + modération commentaires | Support client |

---

## 🧪 Vérification

### Après création, vérifier dans SQL Editor :

```sql
-- 1. Vérifier user existe
SELECT id, email, email_confirmed_at, created_at
FROM auth.users
WHERE email = 'votre-email@example.com';

-- 2. Vérifier profil admin existe
SELECT id, email, full_name, role, created_at, is_active
FROM admin_profiles
WHERE email = 'votre-email@example.com';

-- 3. Vérifier lien entre les deux
SELECT 
    u.email AS auth_email,
    u.created_at AS auth_created,
    ap.email AS profile_email,
    ap.role,
    ap.is_active
FROM auth.users u
LEFT JOIN admin_profiles ap ON u.id = ap.id
WHERE u.email = 'votre-email@example.com';
```

**Résultat attendu** :
```
✅ 1 ligne dans auth.users
✅ 1 ligne dans admin_profiles
✅ Même ID (UUID) dans les deux tables
✅ role = 'super_admin' (ou admin/moderator)
✅ is_active = true
```

---

## 🚨 Troubleshooting

### Erreur : "duplicate key value violates unique constraint"

**Cause** : Email déjà utilisé ou profil déjà créé

**Solution** :
```sql
-- Supprimer ancien profil
DELETE FROM admin_profiles WHERE email = 'votre-email@example.com';

-- Supprimer ancien user (⚠️ CASCADE supprime aussi profil)
DELETE FROM auth.users WHERE email = 'votre-email@example.com';

-- Recréer proprement avec Méthode 1
```

### Erreur : "new row violates row-level security policy"

**Cause** : RLS policy bloque INSERT (normalement résolu par fix)

**Solution** :
```sql
-- Vérifier policies INSERT existent
SELECT policyname, roles
FROM pg_policies
WHERE tablename = 'admin_profiles' AND cmd = 'INSERT';

-- Si absent, réappliquer migration fix_admin_profiles_insert_policy
```

### Impossible de se connecter après création

**Cause** : Email non confirmé

**Solution** :
```sql
-- Confirmer email manuellement
UPDATE auth.users
SET email_confirmed_at = NOW()
WHERE email = 'votre-email@example.com';
```

---

## 📊 Commandes Utiles

### Lister tous les admins
```sql
SELECT 
    ap.email,
    ap.full_name,
    ap.role,
    ap.is_active,
    ap.last_login,
    ap.login_count,
    u.email_confirmed_at
FROM admin_profiles ap
JOIN auth.users u ON ap.id = u.id
ORDER BY ap.created_at DESC;
```

### Changer rôle d'un admin
```sql
UPDATE admin_profiles
SET role = 'super_admin'  -- ou 'admin', 'moderator'
WHERE email = 'email@example.com';
```

### Désactiver un admin
```sql
UPDATE admin_profiles
SET is_active = false
WHERE email = 'email@example.com';
```

### Supprimer un admin complètement
```sql
-- Supprimer profil d'abord (sinon foreign key error)
DELETE FROM admin_profiles WHERE email = 'email@example.com';

-- Puis supprimer user auth
DELETE FROM auth.users WHERE email = 'email@example.com';
```

---

## 🎯 Recommandation

**Pour votre premier admin** : Utilisez **MÉTHODE 1** (Dashboard)
- ✅ Le plus simple et sûr
- ✅ Pas besoin de code/scripts
- ✅ Pas besoin de Service Role Key
- ✅ Interface visuelle intuitive

**Pour créations automatiques** : Utilisez **MÉTHODE 3** (OAuth)
- ✅ Pas de gestion passwords
- ✅ Trigger automatique
- ✅ Sécurisé via Google

---

## 📚 Documentation Associée

- **CHANGELOG_AUTH_FIX.md** : Détails du fix RLS policies
- **FIX_AUTH_GOOGLE.md** : Configuration OAuth Google
- **BACKEND_SETUP.md** : Architecture complète backend

---

**Date** : 7 octobre 2025  
**Auteur** : GitHub Copilot (Claude 4.5 Sonnet)
