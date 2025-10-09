import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export const metadata: Metadata = {
  title: 'Développement Web Moderne - React, Next.js, TypeScript',
  description: 'Développement web professionnel avec React 18, Next.js 14 et TypeScript. Sites performants, scalables et optimisés SEO pour PME/ETI.'
};

const BENEFITS = [
  {
    title: 'Performance Native',
    description: 'Next.js 14 App Router, optimisations automatiques, Core Web Vitals >90',
    metrics: ['Temps de chargement < 2s', 'Score Lighthouse 95+', 'SEO optimisé']
  },
  {
    title: 'Évolutivité Garantie',
    description: 'Architecture modulaire, composants réutilisables, maintenance facilitée',
    metrics: ['Code TypeScript strict', 'Tests automatisés', 'Documentation complète']
  },
  {
    title: 'Sécurité & Fiabilité',
    description: 'Meilleures pratiques sécurité, déploiement automatisé, monitoring 24/7',
    metrics: ['HTTPS/SSL', 'Backups automatiques', 'Support continu']
  }
];

const TECHNOLOGIES = [
  { name: 'React 18', level: 'expert' as const, description: 'Server Components, Concurrent Features' },
  { name: 'Next.js 14', level: 'expert' as const, description: 'App Router, RSC, optimisations' },
  { name: 'TypeScript', level: 'expert' as const, description: 'Typage strict, interfaces robustes' },
  { name: 'Tailwind CSS', level: 'expert' as const, description: 'Utility-first, design system' },
  { name: 'Framer Motion', level: 'avancé' as const, description: 'Animations fluides' }
];

const USE_CASES = [
  {
    title: 'Site Vitrine Premium',
    description: 'PME services B2B, conversion optimisée',
    price: '3 500€ - 8 000€',
    deliveryTime: '3-6 semaines',
    features: ['Design sur-mesure', 'CMS headless', 'Analytics avancées', 'Support 6 mois']
  },
  {
    title: 'Plateforme E-commerce',
    description: 'Boutique en ligne moderne, paiements sécurisés',
    price: '8 000€ - 20 000€',
    deliveryTime: '6-10 semaines',
    features: ['Stripe integration', 'Gestion stock', 'Dashboard admin', 'Multi-devises']
  },
  {
    title: 'Application Web Custom',
    description: 'SaaS, dashboard métier, outils internes',
    price: '10 000€ - 50 000€',
    deliveryTime: '8-16 semaines',
    features: ['Architecture scalable', 'API REST/GraphQL', 'Auth sécurisée', 'Intégrations']
  }
];

export default function DeveloppementWebPage() {
  return (
    <>
      <div className="bg-beige-light py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Services', href: '/services' }, { label: 'Développement Web' }]} />
        </div>
      </div>

      <section className="section-padding bg-gradient-to-br from-beige-light to-beige-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Développement Web Moderne</h1>
          <p className="text-xl text-dark-light mb-8">
            React, Next.js, TypeScript - Technologies de pointe pour sites performants et scalables
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/devis">
              <Button variant="primary" size="lg">Obtenir un devis</Button>
            </Link>
            <Link href="/realisations">
              <Button variant="outline" size="lg">Voir nos projets</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Pourquoi choisir nos solutions ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BENEFITS.map((benefit) => (
              <Card key={benefit.title}>
                <CardHeader>
                  <CardTitle>{benefit.title}</CardTitle>
                  <CardDescription>{benefit.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {benefit.metrics.map((metric) => (
                      <li key={metric} className="flex items-start">
                        <span className="text-beige-primary mr-2">✓</span>
                        <span className="text-sm text-dark-light">{metric}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-beige-light">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Technologies & Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNOLOGIES.map((tech) => (
              <Card key={tech.name}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-lg">{tech.name}</CardTitle>
                    <Badge variant="technology">{tech.level}</Badge>
                  </div>
                  <CardDescription>{tech.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Cas d&apos;usage & Tarifs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {USE_CASES.map((useCase) => (
              <Card key={useCase.title} variant="service">
                <CardHeader>
                  <CardTitle>{useCase.title}</CardTitle>
                  <CardDescription>{useCase.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="text-2xl font-bold text-dark-primary">{useCase.price}</div>
                    <div className="text-sm text-dark-lighter">Délai : {useCase.deliveryTime}</div>
                  </div>
                  <ul className="space-y-2">
                    {useCase.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <span className="text-beige-primary mr-2">✓</span>
                        <span className="text-sm text-dark-light">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/devis">
              <Button variant="primary" size="lg">
                Obtenir une estimation personnalisée
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
