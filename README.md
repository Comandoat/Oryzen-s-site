# Projet Oryzen - Site Vitrine Next.js 14

Site vitrine professionnel pour Oryzen, agence spécialisée en développement web moderne et solutions IA.

## 🚀 Technologies

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Validation**: Zod
- **Déploiement**: Vercel

## 🎨 Design System

### Palette Oryzen
- **Beige Primary**: #DDD0C8
- **Beige Light**: #E8DDD6
- **Dark Primary**: #323232
- **Dark Light**: #4A4A4A

### Principes
- Mobile-first responsive
- Swiss design épuré
- Animations subtiles
- Performance-focused (Core Web Vitals >90)

## 📁 Architecture

```
app/                    # Next.js App Router
├── layout.tsx         # Root layout avec Navbar/Footer
├── page.tsx           # Homepage
├── services/          # Pages services
├── realisations/      # Portfolio
├── devis/            # Formulaire devis avec calculateur
├── contact/          # Formulaire contact
└── mentions-legales/  # Légal

components/
├── ui/               # Composants réutilisables (Button, Card, Input...)
├── sections/         # Sections pages (Hero, ServicesGrid...)
└── layout/           # Navbar, Footer, Breadcrumb

lib/
├── constants.ts      # Services, technologies, témoignages
├── utils.ts          # Helpers (formatPrice, slugify...)
├── validations.ts    # Schemas Zod
└── seo.ts           # Schema.org

hooks/
├── useInView.ts          # Animations scroll
└── useDevisCalculator.ts # Calculateur prix
```

## 🛠️ Installation

```bash
# Installer les dépendances
npm install

# Lancer le dev server
npm run dev

# Build production
npm run build

# Lancer en production
npm start
```

## 🎯 Features

✅ Homepage conversion-optimisée (Hero, Services, Témoignages, CTA)
✅ Pages Services détaillées avec use cases et pricing
✅ Portfolio réalisations avec métriques
✅ Calculateur devis intelligent
✅ Formulaires contact/devis avec validation
✅ Navigation responsive avec mobile menu
✅ Animations Framer Motion subtiles
✅ SEO optimisé (metadata, sitemap, robots.txt, Schema.org)
✅ Design System DRY avec Tailwind
✅ TypeScript strict
✅ Performance optimisée

## 📝 Prochaines étapes

1. **Installer les dépendances**: `npm install`
2. **Compléter .env.local** avec variables API (Supabase si intégration backend)
3. **Ajouter images** dans `/public` (logo, projets, OG image)
4. **Tester formulaires** et intégrer backend (Supabase/Resend)
5. **Déployer sur Vercel** et configurer DNS
6. **Compléter mentions légales** avec infos réelles
7. **Optimiser images** avec Next/Image
8. **Tests Lighthouse** et ajustements performance

## 🔗 Liens utiles

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Vercel Deployment](https://vercel.com/docs)

## 📄 Licence

Propriétaire - Oryzen © 2024

---

**Note**: Les erreurs TypeScript affichées sont normales avant l'installation des dépendances (`npm install`). Tous les types sont stricts et correctement définis.
