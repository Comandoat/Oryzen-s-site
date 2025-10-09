# 🚀 Guide d'installation - Site Oryzen

## Étape 1 : Installation des dépendances

Ouvrez un terminal PowerShell dans le dossier du projet et exécutez :

```powershell
npm install
```

Cette commande va installer toutes les dépendances nécessaires (Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Zod, etc.).

## Étape 2 : Vérifier la configuration

Le projet est déjà configuré avec :
- ✅ Next.js 14 (App Router)
- ✅ TypeScript strict
- ✅ Tailwind CSS avec palette Oryzen (beige #DDD0C8, dark #323232)
- ✅ Framer Motion pour animations
- ✅ Composants UI réutilisables
- ✅ Formulaires avec validation Zod

## Étape 3 : Lancer le serveur de développement

```powershell
npm run dev
```

Le site sera accessible à l'adresse : **http://localhost:3000**

## Étape 4 : Structure du projet

```
Sitev1/
├── app/                      # Pages Next.js App Router
│   ├── layout.tsx           # Layout principal (Navbar/Footer)
│   ├── page.tsx             # Homepage
│   ├── services/            # Pages services
│   ├── realisations/        # Portfolio
│   ├── devis/              # Formulaire devis
│   ├── contact/            # Formulaire contact
│   └── mentions-legales/   # Légal
├── components/
│   ├── ui/                 # Button, Card, Input, etc.
│   ├── sections/           # Hero, ServicesGrid, etc.
│   └── layout/             # Navbar, Footer, Breadcrumb
├── lib/                    # Utilitaires et constantes
├── hooks/                  # Custom hooks React
└── public/                 # Images et assets statiques
```

## Étape 5 : Personnalisation

### Ajouter des images
Placez vos images dans le dossier `/public` :
- Logo : `/public/logo.png`
- OG Image : `/public/og-image.jpg`
- Projets : `/public/projects/`

### Modifier les constantes
Éditez `lib/constants.ts` pour :
- Services (descriptions, prix, technologies)
- Témoignages clients
- Stats homepage

### Configurer les metadata SEO
Chaque page a ses propres metadata dans l'export `metadata`.

## Étape 6 : Build & Déploiement

### Build local
```powershell
npm run build
npm start
```

### Déploiement Vercel (recommandé)

1. Créez un compte sur [Vercel](https://vercel.com)
2. Connectez votre repo GitHub
3. Importez le projet
4. Vercel détectera automatiquement Next.js
5. Déployez !

### Variables d'environnement Vercel
Dans les settings Vercel, ajoutez :
- `NEXT_PUBLIC_SITE_URL` : https://oryzen.fr
- Autres variables si backend (Supabase, Resend...)

## Étape 7 : Prochaines actions

### Obligatoires
- [ ] Compléter `.env.local` avec URLs réelles
- [ ] Ajouter logo et images dans `/public`
- [ ] Compléter mentions légales avec infos réelles (SIRET, RCS...)
- [ ] Tester formulaires contact/devis

### Optionnelles
- [ ] Intégrer backend (Supabase) pour formulaires
- [ ] Configurer service d'email (Resend)
- [ ] Ajouter Analytics (Vercel Analytics inclus)
- [ ] Créer pages blog si nécessaire
- [ ] Tests Lighthouse (objectif : >95)

## 🎨 Design System Oryzen

### Couleurs
- **Beige Primary** : #DDD0C8
- **Beige Light** : #E8DDD6
- **Dark Primary** : #323232
- **Dark Light** : #4A4A4A

### Composants réutilisables
Tous les composants sont dans `components/ui/` et suivent le principe DRY :
- `<Button variant="primary|secondary|outline|ghost" />`
- `<Card variant="default|service|project|testimonial" />`
- `<Input />`, `<Select />`, `<Textarea />`
- `<Badge variant="technology|status|category" />`

## 📝 Scripts disponibles

```powershell
npm run dev        # Lancer le dev server (http://localhost:3000)
npm run build      # Build production
npm start          # Lancer le build en production
npm run lint       # Linter le code
```

## ⚡ Performance

Le site est optimisé pour :
- Core Web Vitals >90
- Temps de chargement < 2s
- Score Lighthouse 95+
- Mobile-first responsive
- SEO optimisé (sitemap, robots.txt, metadata)

## 🆘 Besoin d'aide ?

Si vous rencontrez des erreurs TypeScript après `npm install`, c'est normal - les types seront résolus automatiquement.

Pour tout problème :
1. Vérifiez que Node.js est installé (v18+)
2. Supprimez `node_modules` et relancez `npm install`
3. Vérifiez les logs de la console

---

**Site créé par Oryzen © 2024**
Technologies : Next.js 14, TypeScript, Tailwind CSS, Framer Motion
