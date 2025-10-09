# 🚀 DÉMARRAGE RAPIDE - Backend Oryzen

## 📋 Installation complète en 3 étapes (10 minutes)

### 1. Récupérer la Service Role Key

```bash
# 1. Ouvrir Dashboard Supabase
https://supabase.com/dashboard/project/mecubvnkfsnkpongpety

# 2. Aller dans : Settings > API
# 3. Copier la "service_role" key (secret)
# 4. Coller dans .env.local :
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 2. Installer dépendances

```bash
npm install
```

### 3. Créer premier admin

**Via Supabase Dashboard** :
1. Dashboard > Authentication > Users > **Add User**
2. Email : `admin@oryzen.fr`, Password : `AdminOryzen2025!`
3. Auto Confirm User : **✅**
4. Copier l'UUID
5. Table Editor > `admin_profiles` > Insert :
   ```json
   {
     "id": "uuid-copié",
     "email": "admin@oryzen.fr",
     "full_name": "Admin Oryzen",
     "role": "super_admin"
   }
   ```

### 4. Lancer le serveur

```bash
npm run dev
```

**Tester** :
- Login : http://localhost:3000/admin/login
- Dashboard : http://localhost:3000/admin/dashboard
- Services : http://localhost:3000/services

---

## ✅ Ce qui est déjà fait

- ✅ **18 tables** créées (services, devis, analytics, admin, etc.)
- ✅ **5 services démo** (Site Vitrine, E-commerce, App Web, Chatbot IA, etc.)
- ✅ **RLS sécurité** (20+ politiques)
- ✅ **Admin panel** fonctionnel
- ✅ **Analytics** intégré
- ✅ **Types TypeScript** générés

---

## 📚 Documentation

- **Installation complète** : `INSTALLATION_FINALE.md` (ce fichier détaillé)
- **Backend complet** : `BACKEND.md` (600+ lignes documentation)
- **Guide MCP** : `DATABASE_CREATED.md` (étapes automatisation)
- **Quick Start** : `START_HERE_BACKEND.md` (15 min setup)

---

## 🚨 Problème ?

### Services ne chargent pas
```bash
# Vérifier dans Table Editor : 5 services doivent exister
# Si vide : Les migrations n'ont pas été appliquées
```

### Admin unauthorized
```bash
# Créer profil admin dans table admin_profiles (voir étape 3)
```

### Erreur "Missing env variables"
```bash
# Vérifier .env.local contient :
# - NEXT_PUBLIC_SUPABASE_URL
# - NEXT_PUBLIC_SUPABASE_ANON_KEY
# - SUPABASE_SERVICE_ROLE_KEY (à ajouter manuellement)
```

---

## 🎯 Next Steps

1. [ ] Récupérer Service Role Key (Dashboard > Settings > API)
2. [ ] Installer dépendances (`npm install`)
3. [ ] Créer admin (voir étape 3)
4. [ ] Lancer serveur (`npm run dev`)
5. [ ] Tester login admin
6. [ ] (Optionnel) Configurer Google OAuth

**Bon développement ! 🚀**
