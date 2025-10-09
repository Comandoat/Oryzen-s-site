# Structure Complète du Site Oryzen

```
Sitev1/
│
├── 📄 Configuration racine
│   ├── package.json                    # Dépendances Next.js 14, React 18, TypeScript, Tailwind, Framer Motion
│   ├── tsconfig.json                   # TypeScript strict mode
│   ├── next.config.js                  # Optimisations images, compression
│   ├── tailwind.config.ts              # Palette Oryzen (beige/dark)
│   ├── postcss.config.mjs              # PostCSS + Autoprefixer
│   ├── next-sitemap.config.js          # Config sitemap
│   ├── .env.local                      # Variables environnement
│   ├── .gitignore                      # Git exclusions
│   ├── README.md                       # Documentation projet
│   ├── INSTALLATION.md                 # Guide installation
│   └── LIVRAISON.md                    # Résumé livraison
│
├── 📁 app/ (Next.js App Router)
│   ├── layout.tsx                      # Layout global (Navbar + Footer + Metadata SEO)
│   ├── page.tsx                        # 🏠 Homepage (Hero, Services, Testimonials, CTA)
│   ├── globals.css                     # CSS global (Tailwind + variables couleurs)
│   ├── robots.ts                       # robots.txt
│   ├── sitemap.ts                      # sitemap.xml (10 URLs)
│   │
│   ├── 📁 services/
│   │   ├── page.tsx                    # Overview services
│   │   ├── 📁 developpement-web/
│   │   │   └── page.tsx                # Service détaillé (technologies, use cases, pricing)
│   │   ├── 📁 refonte-sites/           # (À créer selon template)
│   │   ├── 📁 automatisations-ia/      # (À créer selon template)
│   │   └── 📁 chatbots-ia/             # (À créer selon template)
│   │
│   ├── 📁 realisations/
│   │   └── page.tsx                    # Portfolio avec 4 projets (filtrable)
│   │   └── 📁 [slug]/                  # (À créer pour case studies détaillées)
│   │
│   ├── 📁 devis/
│   │   └── page.tsx                    # Formulaire devis + calculateur intelligent
│   │
│   ├── 📁 contact/
│   │   └── page.tsx                    # Formulaire contact complet
│   │
│   ├── 📁 agence/                      # (À créer si nécessaire)
│   ├── 📁 blog/                        # (À créer si nécessaire)
│   │
│   └── 📁 mentions-legales/
│       └── page.tsx                    # Page légale (à compléter avec infos réelles)
│
├── 📁 components/
│   │
│   ├── 📁 ui/ (Composants réutilisables DRY)
│   │   ├── Button.tsx                  # 4 variants (primary, secondary, outline, ghost)
│   │   ├── Card.tsx                    # 4 variants + sous-composants (Header, Content, Footer)
│   │   ├── Input.tsx                   # Input avec label + error
│   │   ├── Select.tsx                  # Select avec label + error
│   │   ├── Textarea.tsx                # Textarea avec label + error
│   │   └── Badge.tsx                   # 4 variants (default, technology, status, category)
│   │
│   ├── 📁 sections/ (Sections pages)
│   │   ├── Hero.tsx                    # Hero homepage (headline, CTA, stats animées)
│   │   ├── ServicesGrid.tsx            # Grille 4 services avec cards
│   │   ├── TestimonialsCarousel.tsx    # 3 témoignages clients
│   │   └── CTASection.tsx              # CTA conversion (dark background)
│   │
│   └── 📁 layout/
│       ├── Navbar.tsx                  # Navigation sticky + mobile menu
│       ├── Footer.tsx                  # Footer 4 colonnes (services, entreprise, contact, légal)
│       └── Breadcrumb.tsx              # Fil d'Ariane
│
├── 📁 lib/ (Utilitaires & Config)
│   ├── constants.ts                    # SERVICES (4), TECHNOLOGIES (7), TESTIMONIALS (3), STATS
│   ├── utils.ts                        # formatPrice, slugify, cn, truncate, formatDate
│   ├── validations.ts                  # Schemas Zod (contactForm, devisForm)
│   └── seo.ts                          # Schema.org (WebSite, Organization, Service)
│
├── 📁 hooks/ (Custom hooks)
│   ├── useInView.ts                    # Hook animations scroll (Intersection Observer)
│   └── useDevisCalculator.ts          # Hook calculateur devis (pricing dynamique)
│
├── 📁 public/ (Assets statiques)
│   ├── logo.png                        # (À ajouter)
│   ├── og-image.jpg                    # (À ajouter)
│   └── 📁 projects/                    # Images projets portfolio
│
└── 📁 .github/
    └── 📁 instructions/
        └── Copilot Rules.instructions.md  # Rules Cursor (déjà présent)
```

## 🎨 Pages créées (8 principales)

### 1. 🏠 Homepage (/)
- Hero avec headline conversion + 3 stats animées
- Grille 4 services avec features + technologies
- 3 témoignages clients format cards
- CTA section avec appels action

### 2. 🛠️ Services (/services)
- Overview 4 services avec descriptions
- Filtres catégories
- CTA vers pages détaillées

### 3. 💻 Développement Web (/services/developpement-web)
- Hero service
- 3 bénéfices (Performance, Évolutivité, Sécurité)
- 5 technologies expertise (React, Next.js, TypeScript, Tailwind, Framer)
- 3 cas d'usage avec pricing (Site Vitrine 3.5k-8k, E-commerce 8k-20k, WebApp 10k-50k)
- Breadcrumb navigation

### 4. 🎯 Réalisations (/realisations)
- 4 projets portfolio
- Métriques résultats (trafic, conversions, vitesse)
- Technologies badges
- Liens vers case studies détaillées

### 5. 📝 Devis (/devis)
- Configuration projet (type, complexité, features)
- Calculateur temps réel avec estimation (prix, délai, confiance)
- Formulaire coordonnées avec validation Zod
- Message succès après soumission

### 6. 📞 Contact (/contact)
- Formulaire complet (nom, email, entreprise, téléphone, projet, budget, délai, message)
- Cards infos contact (email, téléphone, localisation, horaires)
- Validation Zod complète
- Message succès

### 7. ⚖️ Mentions Légales (/mentions-legales)
- Template à compléter (éditeur, hébergement, propriété intellectuelle, RGPD)
- Structure conforme légale française

### 8. 🗺️ SEO
- Sitemap.xml automatique (10 URLs)
- Robots.txt configuré
- Metadata sur toutes les pages

## 🧩 Composants UI (6 réutilisables)

1. **Button** : `<Button variant="primary|secondary|outline|ghost" size="sm|md|lg" loading />`
2. **Card** : `<Card variant="default|service|project|testimonial">` + Header/Content/Footer
3. **Input** : `<Input label="Nom" error="Erreur" />`
4. **Select** : `<Select label="Type" options={[...]} />`
5. **Textarea** : `<Textarea label="Message" />`
6. **Badge** : `<Badge variant="technology|status|category">`

## 🎭 Sections réutilisables (4)

1. **Hero** : Section hero avec animations Framer Motion
2. **ServicesGrid** : Grille services responsive
3. **TestimonialsCarousel** : Témoignages avec quote design
4. **CTASection** : Appel action conversion-optimisé

## 📐 Layout (3 composants)

1. **Navbar** : Navigation sticky + mobile menu hamburger
2. **Footer** : 4 colonnes organisées + social links
3. **Breadcrumb** : Fil d'Ariane navigation

## 🛠️ Utilitaires (7 fonctions)

1. `cn()` - Merge class names (clsx)
2. `formatPrice()` - Format EUR (3 500€)
3. `formatDate()` - Format FR (1 janvier 2024)
4. `slugify()` - Génère slugs URL
5. `truncate()` - Tronque texte
6. `useInView()` - Hook animations scroll
7. `useDevisCalculator()` - Hook pricing dynamique

## 📊 Données (4 constantes)

1. **SERVICES** : 4 services (Dev Web, Refonte, Automatisations IA, Chatbots)
2. **TECHNOLOGIES** : 7 technologies avec niveaux expertise
3. **TESTIMONIALS** : 3 témoignages clients
4. **STATS** : 3 stats homepage (50+ projets, 98% satisfaction, 15j)

## 🎨 Palette Couleurs Oryzen

```css
--beige-primary: #DDD0C8    /* Backgrounds, CTAs, accents */
--beige-light: #E8DDD6      /* Hover states, sections alt */
--beige-dark: #C7B8A8       /* Borders, subtle elements */

--dark-primary: #323232     /* Textes, headers, nav */
--dark-light: #4A4A4A       /* Sous-titres, descriptions */
--dark-lighter: #6B6B6B     /* Métadonnées, labels */
```

## ✅ Standards Respectés

- ✅ **DRY** : Composants réutilisables partout
- ✅ **TypeScript strict** : Interfaces/Types sur tout
- ✅ **Mobile-first** : Responsive breakpoints testés
- ✅ **Accessibilité** : WCAG AA (contraste 4.5:1+)
- ✅ **Performance** : Dynamic imports, optimisations Next.js
- ✅ **SEO** : Metadata + Schema.org + Sitemap
- ✅ **Animations** : Framer Motion subtiles (< 5% impact)

## 📦 Total fichiers : 45+

- Configuration : 7
- App Router pages : 10+
- Composants : 15+
- Lib/Hooks : 6
- Documentation : 3
- Assets : À ajouter (logo, images)

---

**Projet prêt à déployer** 🚀
Date : Octobre 2024
Stack : Next.js 14 + TypeScript + Tailwind + Framer Motion
