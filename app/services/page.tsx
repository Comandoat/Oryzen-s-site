import type { Metadata } from 'next';
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { CTASection } from '@/components/sections/CTASection';
import { Star, Wrench, Code, Sparkles, TrendingUp, Users, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services Web & IA - Développement, Refontes, Automatisations | Oryzen',
  description: 'Découvrez nos services : développement web moderne, refontes de sites, automatisations IA et chatbots intelligents pour PME/ETI en France.',
  keywords: 'agence web IA, développement Next.js, refonte site web, automatisation IA, chatbot intelligent, transformation digitale PME'
};

interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  icon: string;
  base_price: number;
  is_featured: boolean;
}

const CATEGORY_COLORS: Record<string, string> = {
  web: 'bg-blue-100 text-blue-800',
  ai: 'bg-purple-100 text-purple-800',
  marketing: 'bg-green-100 text-green-800',
  consulting: 'bg-orange-100 text-orange-800',
};

const CATEGORY_LABELS: Record<string, string> = {
  web: 'Développement Web',
  ai: 'Intelligence Artificielle',
  marketing: 'Marketing Digital',
  consulting: 'Conseil & Stratégie',
};

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  web: Code,
  ai: Sparkles,
  marketing: TrendingUp,
  consulting: Users,
};

export default async function ServicesPage() {
  const supabase = createServerComponentClient({ cookies });

  const { data: services, error } = await supabase
    .from('services')
    .select('*')
    .eq('active', true)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error loading services:', error);
  }

  const activeServices = services || [];
  const featuredServices = activeServices.filter(s => s.is_featured);

  return (
    <>
      {/* Hero Section */}
      <section className="section-padding bg-beige-light">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-primary mb-6">
            Nos Services
          </h1>
          <p className="text-lg md:text-xl text-dark-light max-w-3xl mx-auto">
            Des solutions web modernes et IA adaptées aux besoins de votre entreprise.
            Développement sur-mesure, refontes, automatisations et chatbots intelligents.
          </p>
        </div>
      </section>

      {/* Featured Services */}
      {featuredServices.length > 0 && (
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-dark-primary mb-8 text-center flex items-center justify-center gap-2">
              <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
              Services Phares
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredServices.map((service) => (
                <ServiceCard key={service.id} service={service} featured />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Services */}
      <section className="section-padding bg-beige-light">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-dark-primary mb-8 text-center">
            Tous nos services
          </h2>
          
          {activeServices.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-dark-light text-lg">
                Nos services sont en cours de mise à jour. Revenez bientôt !
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  );
}

function ServiceCard({ service, featured = false }: { service: Service; featured?: boolean }) {
  const IconComponent = service.category ? CATEGORY_ICONS[service.category] : Wrench;
  
  return (
    <Link
      href={`/services/${service.slug}`}
      className={`block bg-white rounded-lg p-6 shadow-sm border transition-all hover:shadow-md hover:scale-105 ${
        featured ? 'border-beige-primary border-2' : 'border-gray-200'
      }`}
    >
      {/* Icon & Category */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-lg bg-beige-light flex items-center justify-center">
          <IconComponent className="w-6 h-6 text-dark-primary" />
        </div>
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${CATEGORY_COLORS[service.category] || 'bg-gray-100 text-gray-800'}`}>
          {CATEGORY_LABELS[service.category] || service.category}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-dark-primary mb-3 flex items-center gap-2">
        {service.title}
        {featured && <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />}
      </h3>

      {/* Description */}
      <p className="text-dark-light mb-4 line-clamp-3">
        {service.description}
      </p>

      {/* Price */}
      {service.base_price > 0 && (
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <span className="text-sm text-dark-light">À partir de</span>
          <span className="text-lg font-semibold text-dark-primary">
            {service.base_price.toLocaleString('fr-FR')} €
          </span>
        </div>
      )}

      {/* CTA */}
      <div className="mt-4 flex items-center gap-2 text-beige-primary font-medium group">
        <span className="group-hover:underline">En savoir plus</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
