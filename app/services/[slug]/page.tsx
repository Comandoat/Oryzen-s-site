import type { Metadata } from 'next';
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CTASection } from '@/components/sections/CTASection';
import { Star, Check, Code, Sparkles, TrendingUp, Users, Wrench, MessageCircle, FileText } from 'lucide-react';

interface ServiceDetail {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  icon: string;
  base_price: number;
  features: any;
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

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const supabase = createServerComponentClient({ cookies });
  
  const { data: service } = await supabase
    .from('services')
    .select('title, description')
    .eq('slug', params.slug)
    .eq('active', true)
    .single();

  if (!service) {
    return {
      title: 'Service non trouvé | Oryzen',
      description: 'Ce service n\'existe pas ou n\'est plus disponible.'
    };
  }

  return {
    title: `${service.title} - Services Oryzen`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const supabase = createServerComponentClient({ cookies });

  const { data: service, error } = await supabase
    .from('services')
    .select('*')
    .eq('slug', params.slug)
    .eq('active', true)
    .single();

  if (error || !service) {
    notFound();
  }

  const IconComponent = service.category ? CATEGORY_ICONS[service.category] : Wrench;

  // Related services
  const { data: relatedServices } = await supabase
    .from('services')
    .select('id, title, slug, icon, category, base_price')
    .eq('category', service.category)
    .eq('active', true)
    .neq('id', service.id)
    .limit(3);

  return (
    <>
      {/* Breadcrumb */}
      <section className="bg-beige-light py-4">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-sm text-dark-light">
            <Link href="/" className="hover:text-dark-primary">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-dark-primary">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-dark-primary">{service.title}</span>
          </nav>
        </div>
      </section>

      {/* Hero Service */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Info */}
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-xl bg-beige-light flex items-center justify-center">
                  <IconComponent className="w-8 h-8 text-dark-primary" />
                </div>
                <span className={`text-sm px-3 py-1 rounded-full font-medium ${CATEGORY_COLORS[service.category] || 'bg-gray-100 text-gray-800'}`}>
                  {CATEGORY_LABELS[service.category] || service.category}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-dark-primary mb-6 flex items-center gap-3">
                {service.title}
                {service.is_featured && <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />}
              </h1>

              <p className="text-lg text-dark-light mb-8 leading-relaxed">
                {service.description}
              </p>

              {service.base_price > 0 && (
                <div className="bg-beige-light p-6 rounded-lg mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-dark-light mb-1">Tarif de base</p>
                      <p className="text-3xl font-bold text-dark-primary">
                        {service.base_price.toLocaleString('fr-FR')} €
                      </p>
                    </div>
                    <div className="text-right text-sm text-dark-light">
                      <p>HT</p>
                      <p>À partir de</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact?service=devis"
                  className="px-8 py-4 bg-dark-primary text-beige-primary rounded-md hover:bg-dark-light font-semibold text-center transition-colors flex items-center justify-center gap-2"
                >
                  <FileText className="w-5 h-5" />
                  Demander un devis
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 border-2 border-dark-primary text-dark-primary rounded-md hover:bg-beige-light font-semibold text-center transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Discuter du projet
                </Link>
              </div>
            </div>

            {/* Right: Features */}
            <div className="bg-beige-light p-8 rounded-lg">
              <h2 className="text-2xl font-bold text-dark-primary mb-6">
                Ce qui est inclus
              </h2>

              {service.features && Array.isArray(service.features) && service.features.length > 0 ? (
                <ul className="space-y-4">
                  {service.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-dark-primary">{feature}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-dark-primary">Développement sur-mesure</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-dark-primary">Support technique inclus</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-dark-primary">Garantie satisfaction</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-dark-primary">Documentation complète</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices && relatedServices.length > 0 && (
        <section className="section-padding bg-beige-light">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-dark-primary mb-8 text-center">
              Services similaires
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedServices.map((related) => {
                const RelatedIcon = related.category ? CATEGORY_ICONS[related.category] : Wrench;
                return (
                  <Link
                    key={related.id}
                    href={`/services/${related.slug}`}
                    className="block bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-lg bg-beige-light flex items-center justify-center mb-4">
                      <RelatedIcon className="w-6 h-6 text-dark-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-dark-primary mb-3">
                      {related.title}
                    </h3>
                    {related.base_price > 0 && (
                      <p className="text-dark-light">
                        À partir de <span className="font-semibold text-dark-primary">{related.base_price.toLocaleString('fr-FR')} €</span>
                      </p>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <CTASection />
    </>
  );
}
