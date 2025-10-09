# Système de Gestion des Devis - Documentation

## Vue d'ensemble

Le système de gestion des devis permet aux visiteurs de créer une demande de devis depuis le site public, qui est automatiquement enregistrée dans la base de données et accessible via le panel admin.

## Architecture

### 1. Formulaire Public (`/devis`)

**Fichier** : `app/devis/page.tsx`

**Fonctionnalités** :
- Calculateur de devis interactif avec estimation en temps réel
- Formulaire de contact client (nom, email, entreprise, téléphone, message)
- Configuration projet (type, complexité, fonctionnalités, timeline, budget)
- Estimation instantanée (fourchette de prix, délai, confiance)
- Validation GDPR obligatoire

**Flux utilisateur** :
1. Visiteur remplit le calculateur (type projet, complexité, features)
2. Voit l'estimation en temps réel
3. Complète ses coordonnées
4. Soumet le formulaire
5. Reçoit confirmation avec numéro de devis (format: `DEV-AAAAMM-XXXX`)

### 2. API d'enregistrement (`/api/devis`)

**Fichier** : `app/api/devis/route.ts`

**Méthode** : `POST`

**Body requis** :
```json
{
  "nom": "string",
  "email": "string",
  "entreprise": "string (optionnel)",
  "telephone": "string (optionnel)",
  "message": "string (optionnel)",
  "calculator": {
    "projectType": "vitrine|ecommerce|webapp|refonte",
    "complexity": "simple|standard|complexe",
    "timeline": "urgent|standard|flexible",
    "budget": "<5k|5k-15k|15k-50k|>50k",
    "features": ["cms", "multilingual", "auth", ...],
    "estimatedPrice": { "min": number, "max": number },
    "deliveryTime": "string",
    "confidence": number (0-1)
  }
}
```

**Réponse succès** (200) :
```json
{
  "success": true,
  "message": "Demande de devis enregistrée avec succès",
  "quote": {
    "id": "uuid",
    "quote_number": "DEV-202510-1234",
    "status": "draft",
    "client_name": "...",
    "client_email": "...",
    ...
  }
}
```

**Réponse erreur** (400/500) :
```json
{
  "error": "Message d'erreur"
}
```

**Traitement** :
1. Validation des données (nom, email, calculator requis)
2. Génération numéro unique : `DEV-AAAAMM-XXXX` (année + mois + random 4 chiffres)
3. Calcul prix estimé (moyenne min/max du calculateur)
4. Insertion dans table `quotes` avec statut `draft`
5. Retour des données du devis créé

**Valeurs par défaut** :
- `status`: `'draft'`
- `discount_percentage`: `0`
- `discount_amount`: `0`
- `tax_rate`: `20` (TVA française)
- `currency`: `'EUR'`
- `valid_until`: `+30 jours` depuis création
- `items`: JSON avec détails calculateur

### 3. Panel Admin (`/admin/quotes`)

**Fichier** : `app/admin/quotes/page.tsx`

**Fonctionnalités** :
- Liste tous les devis (ordre chronologique inverse)
- Filtres : statut (draft/sent/viewed/accepted/rejected/expired), recherche (nom/email)
- Statistiques : total devis, brouillons, acceptés, montant total
- Actions : voir détails, changer statut

**Statuts disponibles** :
- `draft` (Brouillon) : Nouveau devis non envoyé au client
- `sent` (Envoyé) : Devis envoyé au client par email
- `viewed` (Consulté) : Client a ouvert le devis
- `accepted` (Accepté) : Client a accepté le devis
- `rejected` (Refusé) : Client a refusé le devis
- `expired` (Expiré) : Devis dépassé (après `valid_until`)

**Workflow admin** :
1. Admin reçoit notification nouveau devis (statut `draft`)
2. Admin examine détails (coordonnées, projet, estimation)
3. Admin prépare devis détaillé (ajuste prix, ajoute notes)
4. Admin change statut → `sent` et envoie par email
5. Suivi statut : `viewed` → `accepted` ou `rejected`

## Base de données

**Table** : `quotes`

**Colonnes principales** :
- `id` (uuid, PK)
- `quote_number` (text, unique) - Format: DEV-202510-1234
- `status` (enum) - draft|sent|viewed|accepted|rejected|expired
- `client_name` (text)
- `client_email` (text)
- `client_phone` (text, nullable)
- `client_company` (text, nullable)
- `service_type` (text) - Type projet (vitrine, ecommerce, etc.)
- `project_description` (text, nullable)
- `estimated_price` (numeric) - Prix estimé calculateur
- `discount_percentage` (numeric, nullable)
- `discount_amount` (numeric, nullable)
- `total_amount` (numeric) - Montant avant remise
- `final_amount` (numeric) - Montant final après remise
- `tax_rate` (numeric) - TVA (20%)
- `currency` (text) - EUR
- `valid_until` (timestamptz) - Date d'expiration
- `sent_at`, `viewed_at`, `accepted_at`, `rejected_at` (timestamptz, nullable)
- `notes` (text, nullable) - Notes admin
- `items` (jsonb, nullable) - Détails calculateur
- `created_by` (uuid, FK admin_profiles, nullable)
- `created_at`, `updated_at` (timestamptz)

**Contraintes** :
- `quote_number` : UNIQUE
- `status` : CHECK (valeurs enum)
- `client_email` : format email valide

## Améliorations futures

### Court terme :
- [ ] Email automatique confirmation client (via Resend)
- [ ] Email notification admin nouveau devis
- [ ] Export PDF devis
- [ ] Template devis personnalisable

### Moyen terme :
- [ ] Signature électronique devis
- [ ] Paiement acompte en ligne (Stripe)
- [ ] Relances automatiques (si statut `sent` après X jours)
- [ ] Analytics : taux conversion, temps réponse, etc.

### Long terme :
- [ ] CRM intégré (gestion pipeline clients)
- [ ] Facturations liées aux devis acceptés
- [ ] Intégration calendrier (planification projets)

## Sécurité

### Route API `/api/devis` :
- ✅ Validation données côté serveur
- ✅ Limite champs insérés (pas d'injection arbitrary)
- ❌ Rate limiting (TODO : protéger contre spam)
- ❌ CAPTCHA (TODO : protéger contre bots)

### Panel Admin `/admin/quotes` :
- ✅ Protected par OAuth (middleware Next.js)
- ✅ RLS Supabase (admins seulement)
- ✅ Filtres sanitized (SQL injection safe)

## Tests

### Test formulaire public :
```bash
# 1. Lancer dev server
npm run dev

# 2. Naviguer vers http://localhost:3000/devis
# 3. Remplir formulaire complet
# 4. Soumettre et vérifier :
#    - Message confirmation avec numéro devis
#    - Console browser : pas d'erreurs
#    - Console server : log "Devis enregistré"

# 5. Vérifier panel admin http://localhost:3000/admin/quotes
#    - Nouveau devis apparaît en top liste
#    - Statut "Brouillon"
#    - Données correctes
```

### Test API directe :
```bash
curl -X POST http://localhost:3000/api/devis \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "Test Client",
    "email": "test@example.com",
    "entreprise": "Test Corp",
    "telephone": "0600000000",
    "message": "Projet test",
    "calculator": {
      "projectType": "vitrine",
      "complexity": "standard",
      "timeline": "standard",
      "budget": "5k-15k",
      "features": ["cms", "analytics"],
      "estimatedPrice": { "min": 5000, "max": 8000 },
      "deliveryTime": "1-2 mois",
      "confidence": 0.85
    }
  }'
```

**Réponse attendue** : Status 200, JSON avec `success: true` et objet `quote`

## Maintenance

### Monitoring :
- Vérifier logs API (`console.log` dans route.ts)
- Surveiller erreurs Supabase (dashboard > Logs)
- Checker taux soumission formulaires (Analytics)

### Nettoyage :
- Archiver devis expirés > 6 mois
- Supprimer devis spam (si détectés)
- Purger brouillons > 90 jours non traités

---

**Dernière mise à jour** : 8 octobre 2025
**Version** : 1.0.0
**Auteur** : Oryzen Tech Team
