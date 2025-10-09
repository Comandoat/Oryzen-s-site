import type { Metadata } from 'next';
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import Link from 'next/link';
import Image from 'next/image';
import { CTASection } from '@/components/sections/CTASection';
import { Star, Folder, ArrowRight, Code, Sparkles, TrendingUp, Users, ShoppingBag, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Nos Réalisations - Portfolio Web & IA | Oryzen',
  description: 'Découvrez nos projets web et IA réussis : développements React/Next.js, automatisations, chatbots pour PME/ETI françaises.',
  keywords: 'portfolio agence web, réalisations IA, projets Next.js, études de cas, refonte site web, automatisation entreprise'
};

interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  client_name: string;
  published_at: string;
  is_featured: boolean;
  technologies: string[];
  project_media?: Array<{
    id: string;
    url: string;
    media_type: string;
    display_order: number;
  }>;
}

const CATEGORY_COLORS: Record<string, string> = {
  web: 'bg-blue-100 text-blue-800',
  ai: 'bg-purple-100 text-purple-800',
  marketing: 'bg-green-100 text-green-800',
  consulting: 'bg-orange-100 text-orange-800',
  ecommerce: 'bg-pink-100 text-pink-800',
  automation: 'bg-indigo-100 text-indigo-800',
};

const CATEGORY_LABELS: Record<string, string> = {
  web: 'Développement Web',
  ai: 'Intelligence Artificielle',
  marketing: 'Marketing Digital',
  consulting: 'Conseil',
  ecommerce: 'E-commerce',
  automation: 'Automatisation',
};

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  web: Code,
  ai: Sparkles,
  marketing: TrendingUp,
  consulting: Users,
  ecommerce: ShoppingBag,
  automation: Zap,
};

export default async function RealisationsPage() {
  const supabase = createServerComponentClient({ cookies });

  const { data: projects, error } = await supabase
    .from('projects')
    .select(`
      *,
      project_media (
        id,
        url,
        media_type,
        display_order
      )
    `)
    .not('published_at', 'is', null)
    .order('published_at', { ascending: false });

  if (error) {
    console.error('Error loading projects:', error);
  }

  const activeProjects = (projects || []) as Project[];
  const featuredProjects = activeProjects.filter(p => p.is_featured);

  // Sort project_media by display_order
  activeProjects.forEach(project => {
    if (project.project_media) {
      project.project_media.sort((a, b) => a.display_order - b.display_order);
    }
  });

  return (
    <>
      {/* Hero Section */}
      <section className="section-padding bg-beige-light">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-primary mb-6">
            Nos Réalisations
          </h1>
          <p className="text-lg md:text-xl text-dark-light max-w-3xl mx-auto">
            Découvrez nos projets web et IA réussis. Des solutions concrètes qui génèrent des résultats mesurables pour nos clients.
          </p>
        </div>
      </section>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-dark-primary mb-8 text-center flex items-center justify-center gap-2">
              <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
              Projets Phares
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} featured />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Projects */}
      <section className="section-padding bg-beige-light">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-dark-primary mb-8 text-center">
            Tous les projets
          </h2>
          
          {activeProjects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-dark-light text-lg">
                Nos réalisations sont en cours de mise à jour. Revenez bientôt !
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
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

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const featuredImage = project.project_media?.[0];
  const imageUrl = featuredImage?.url || '/placeholder-project.jpg';

  return (
    <Link
      href={`/realisations/${project.slug}`}
      className={`block bg-white rounded-lg overflow-hidden shadow-sm border transition-all hover:shadow-lg hover:scale-[1.02] ${
        featured ? 'border-beige-primary border-2' : 'border-gray-200'
      }`}
    >
      {/* Image */}
      <div className="relative w-full h-64 bg-gray-100 overflow-hidden">
        {featuredImage ? (
          <Image
            src={imageUrl}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-beige-light">
            <Folder className="w-16 h-16 text-dark-light" />
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-4 right-4">
          <span className={`text-xs px-3 py-1 rounded-full font-medium backdrop-blur-sm ${CATEGORY_COLORS[project.category] || 'bg-gray-100 text-gray-800'}`}>
            {CATEGORY_LABELS[project.category] || project.category}
          </span>
        </div>

        {/* Featured Badge */}
        {featured && (
          <div className="absolute top-4 left-4 bg-white/90 rounded-full p-1">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-dark-primary mb-2">
          {project.title}
        </h3>

        {project.client_name && (
          <p className="text-sm text-dark-light mb-3">
            Client : {project.client_name}
          </p>
        )}

        <p className="text-dark-light mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Technologies */}
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map((tech, index) => (
              <span
                key={index}
                className="text-xs px-2 py-1 bg-beige-light text-dark-primary rounded"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="text-xs px-2 py-1 bg-beige-light text-dark-primary rounded">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        )}

        {/* CTA */}
        <div className="pt-4 border-t border-gray-200 flex items-center gap-2 text-beige-primary font-medium group">
          <span className="group-hover:underline">Voir le projet</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
