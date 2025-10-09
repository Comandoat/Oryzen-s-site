# 🔐 Sécurité - Whitelist Emails Admin

## 📋 Fonctionnement

### Principe
Seuls les **emails whitelistés** peuvent créer un profil admin via OAuth Google.

**Flux sécurisé** :
```
1. User clique "Connexion avec Google"
   ↓
2. Google OAuth : Autorisation
   ↓
3. Supabase crée user dans auth.users
   ↓
4. TRIGGER vérifie email dans whitelist
   ↓
5a. ✅ Email whitelisté → Créer profil admin
5b. ❌ Email NON whitelisté → Pas de profil (accès refusé)
   ↓
6. Middleware vérifie profil admin
   ↓
7a. ✅ Profil existe → Accès dashboard
7b. ❌ Pas de profil → Redirect /admin/unauthorized
```

---

## 🗄️ Structure Base de Données

### Table `admin_email_whitelist`

```sql
CREATE TABLE admin_email_whitelist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,           -- Email autorisé
  added_by uuid REFERENCES admin_profiles(id),  -- Qui a ajouté
  added_at timestamptz DEFAULT NOW(),   -- Quand ajouté
  notes text,                           -- Notes (ex: "Développeur", "Client VIP")
  is_active boolean DEFAULT true        -- Actif/Désactivé
);
```

### RLS Policies

| Policy | Rôle | Opération | Condition |
|--------|------|-----------|-----------|
| **"Admins peuvent voir whitelist"** | `authenticated` | SELECT | User a profil dans `admin_profiles` |
| **"Super admins peuvent modifier whitelist"** | `authenticated` | ALL | User a role `super_admin` |

---

## 👤 Emails Whitelistés Actuels

| Email | Status | Notes | Ajouté le |
|-------|--------|-------|-----------|
| `antoine.capuccio@gmail.com` | ✅ Active | Propriétaire - Accès super admin | 8 oct 2025 |

---

## ➕ Ajouter un Email à la Whitelist

### Méthode 1 : SQL Editor (Dashboard Supabase)

```sql
-- Ajouter un nouvel email autorisé
INSERT INTO admin_email_whitelist (email, notes, is_active)
VALUES 
  ('nouvel-admin@example.com', 'Développeur frontend', true);

-- Vérifier
SELECT * FROM admin_email_whitelist ORDER BY added_at DESC;
```

### Méthode 2 : Via Interface Admin (À CRÉER)

**TODO** : Créer page `/admin/settings/whitelist` avec :
- Liste emails whitelistés
- Formulaire ajouter email
- Toggle activer/désactiver
- Historique modifications

---

## 🚫 Retirer un Email de la Whitelist

### Option A : Désactiver (Recommandé)
```sql
-- Désactiver sans supprimer (garde historique)
UPDATE admin_email_whitelist
SET is_active = false
WHERE email = 'email-a-retirer@example.com';
```

### Option B : Supprimer Définitivement
```sql
-- Supprimer complètement
DELETE FROM admin_email_whitelist
WHERE email = 'email-a-retirer@example.com';
```

**⚠️ Important** : Supprimer un email de la whitelist **ne supprime PAS** le profil admin existant.

Pour **révoquer complètement l'accès** d'un admin :
```sql
-- 1. Retirer de whitelist
UPDATE admin_email_whitelist SET is_active = false WHERE email = 'email@example.com';

-- 2. Désactiver le profil admin (si colonne existe)
-- UPDATE admin_profiles SET is_active = false WHERE email = 'email@example.com';

-- 3. OU supprimer complètement
DELETE FROM admin_profiles WHERE email = 'email@example.com';
DELETE FROM auth.users WHERE email = 'email@example.com';
```

---

## 🧪 Tester la Sécurité

### Test 1 : Email Non Whitelisté

1. **Se connecter avec un autre compte Google** (pas dans whitelist)
2. **Résultat attendu** :
   ```
   ✅ User créé dans auth.users
   ❌ Trigger lève exception "Email non autorisé"
   ❌ Pas de profil admin créé
   ❌ Redirect vers /admin/unauthorized
   ```

3. **Vérifier logs Supabase** :
   ```
   Dashboard > Logs > Postgres Logs
   Rechercher : "Email % non autorisé"
   ```

### Test 2 : Email Whitelisté

1. **Se connecter avec `antoine.capuccio@gmail.com`**
2. **Résultat attendu** :
   ```
   ✅ User créé dans auth.users
   ✅ Trigger crée profil admin
   ✅ Accès /admin/dashboard
   ```

---

## 🔐 Sécurité Multi-Niveaux

### Niveau 1 : Whitelist Email (Trigger)
- ❌ Bloque création profil admin si email non whitelisté
- ✅ Ne bloque PAS création user auth (ils existent dans auth.users mais sans profil)

### Niveau 2 : Middleware Next.js
- ❌ Bloque accès routes `/admin/*` si pas de profil admin
- ✅ Redirect vers `/admin/unauthorized`

### Niveau 3 : RLS Policies Supabase
- ❌ Bloque accès données même si bypass middleware
- ✅ Users sans profil admin ne peuvent pas lire `admin_profiles`, `quotes`, etc.

---

## 📊 Requêtes Utiles

### Lister tous les emails whitelistés actifs
```sql
SELECT email, notes, added_at
FROM admin_email_whitelist
WHERE is_active = true
ORDER BY added_at;
```

### Lister users auth SANS profil admin (bloqués)
```sql
SELECT 
    u.email,
    u.created_at,
    CASE 
        WHEN ap.id IS NULL THEN '❌ Bloqué (pas de profil admin)'
        ELSE '✅ Admin'
    END AS status
FROM auth.users u
LEFT JOIN admin_profiles ap ON u.id = ap.id
WHERE ap.id IS NULL
ORDER BY u.created_at DESC;
```

### Historique modifications whitelist (à créer)
```sql
-- TODO: Ajouter table audit_log pour tracer modifications whitelist
-- CREATE TABLE admin_whitelist_audit (
--   id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
--   action text, -- 'added', 'removed', 'enabled', 'disabled'
--   email text,
--   performed_by uuid REFERENCES admin_profiles(id),
--   performed_at timestamptz DEFAULT NOW()
-- );
```

---

## 🚀 Évolutions Futures

### 1. Interface Admin Whitelist
**Page** : `/admin/settings/whitelist`
- ✅ Liste emails avec status
- ✅ Formulaire ajouter email
- ✅ Toggle activer/désactiver
- ✅ Notes éditables
- ✅ Recherche/filtre
- ✅ Export CSV

### 2. Invitations par Email
**Feature** : Système d'invitations
```sql
CREATE TABLE admin_invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  invited_by uuid REFERENCES admin_profiles(id),
  invited_at timestamptz DEFAULT NOW(),
  expires_at timestamptz DEFAULT NOW() + INTERVAL '7 days',
  used_at timestamptz,
  token text UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex')
);
```

Workflow :
1. Super admin envoie invitation → Email avec lien unique
2. Destinataire clique lien → OAuth Google
3. Trigger vérifie token invitation valide → Crée profil admin
4. Marque invitation comme utilisée

### 3. Rôles Granulaires
**Extensions** :
- `viewer` : Lecture seule
- `editor` : Lecture + Édition contenus
- `admin` : Gestion complète sauf admins
- `super_admin` : Accès total + gestion admins

### 4. Logs d'Audit
**Traçabilité** : Qui a ajouté/retiré quel email, quand

---

## 📚 Documentation Associée

- **CHANGELOG_AUTH_FIX.md** : Historique fixes authentification
- **FIX_AUTH_GOOGLE.md** : Configuration OAuth Google
- **GUIDE_CREATE_ADMIN_MANUALLY.md** : Créer admin manuellement
- **BACKEND_SETUP.md** : Architecture complète backend

---

## ✅ Checklist Sécurité

- [x] Whitelist emails créée
- [x] Trigger vérifie whitelist avant création profil
- [x] RLS policies sur whitelist (seuls admins voient/modifient)
- [x] Votre email whitelisté (`antoine.capuccio@gmail.com`)
- [x] Votre profil promu en `super_admin`
- [ ] Interface admin pour gérer whitelist
- [ ] Système invitations par email
- [ ] Logs d'audit modifications
- [ ] Tests automatisés sécurité

---

**Date** : 8 octobre 2025  
**Auteur** : GitHub Copilot (Claude 4.5 Sonnet)  
**Status** : ✅ **ACTIF ET SÉCURISÉ**
