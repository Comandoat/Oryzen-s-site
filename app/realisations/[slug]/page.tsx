import type { Metadata } from 'next';
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { CTASection } from '@/components/sections/CTASection';
import { Star, ExternalLink, Lightbulb, FileText, Code, Sparkles, TrendingUp, Users, ShoppingBag, Zap, Folder } from 'lucide-react';

interface ProjectDetail {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  client_name: string;
  project_url: string;
  published_at: string;
  is_featured: boolean;
  technologies: string[];
  results: any;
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

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const supabase = createServerComponentClient({ cookies });
  
  const { data: project } = await supabase
    .from('projects')
    .select('title, description, client_name')
    .eq('slug', params.slug)
    .not('published_at', 'is', null)
    .single();

  if (!project) {
    return {
      title: 'Projet non trouvé | Oryzen',
      description: 'Ce projet n\'existe pas ou n\'est plus disponible.'
    };
  }

  return {
    title: `${project.title} - Réalisations Oryzen`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const supabase = createServerComponentClient({ cookies });

  const { data: project, error } = await supabase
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
    .eq('slug', params.slug)
    .not('published_at', 'is', null)
    .single();

  if (error || !project) {
    notFound();
  }

  const projectData = project as ProjectDetail;

  // Sort images by display_order
  if (projectData.project_media) {
    projectData.project_media.sort((a, b) => a.display_order - b.display_order);
  }

  // Related projects
  const { data: relatedProjects } = await supabase
    .from('projects')
    .select('id, title, slug, category, client_name, project_media (url)')
    .eq('category', projectData.category)
    .not('published_at', 'is', null)
    .neq('id', projectData.id)
    .limit(3);

  return (
    <>
      {/* Breadcrumb */}
      <section className="bg-beige-light py-4">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-sm text-dark-light">
            <Link href="/" className="hover:text-dark-primary">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/realisations" className="hover:text-dark-primary">Réalisations</Link>
            <span className="mx-2">/</span>
            <span className="text-dark-primary">{projectData.title}</span>
          </nav>
        </div>
      </section>

      {/* Hero Project */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Title & Meta */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className={`text-sm px-3 py-1 rounded-full font-medium ${CATEGORY_COLORS[projectData.category] || 'bg-gray-100 text-gray-800'}`}>
                {CATEGORY_LABELS[projectData.category] || projectData.category}
              </span>
              {projectData.is_featured && (
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm text-dark-light">Projet phare</span>
                </div>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-dark-primary mb-4">
              {projectData.title}
            </h1>

            {projectData.client_name && (
              <p className="text-xl text-dark-light mb-2">
                Client : <span className="font-semibold text-dark-primary">{projectData.client_name}</span>
              </p>
            )}

            {projectData.published_at && (
              <p className="text-dark-light">
                Publié le {new Date(projectData.published_at).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' })}
              </p>
            )}
          </div>

          {/* Main Image */}
          {projectData.project_media && projectData.project_media.length > 0 && (
            <div className="relative w-full h-[500px] rounded-lg overflow-hidden mb-12 shadow-lg">
              <Image
                src={projectData.project_media[0].url}
                alt={projectData.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
              />
            </div>
          )}

          {/* Description & Details */}
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left: Description */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-dark-primary mb-4">
                  À propos du projet
                </h2>
                <p className="text-lg text-dark-light leading-relaxed">
                  {projectData.description}
                </p>
              </div>

              {/* Gallery */}
              {projectData.project_media && projectData.project_media.length > 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-dark-primary mb-4">
                    Galerie
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {projectData.project_media.slice(1).map((media) => (
                      <div key={media.id} className="relative w-full h-64 rounded-lg overflow-hidden">
                        <Image
                          src={media.url}
                          alt={`${projectData.title} - Image ${media.display_order}`}
                          fill
                          className="object-cover hover:scale-110 transition-transform duration-300"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Results */}
              {projectData.results && Array.isArray(projectData.results) && projectData.results.length > 0 && (
                <div className="bg-beige-light p-8 rounded-lg">
                  <h2 className="text-2xl font-bold text-dark-primary mb-6 flex items-center gap-2">
                    <TrendingUp className="w-6 h-6" />
                    Résultats
                  </h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {projectData.results.map((result: any, index: number) => (
                      <div key={index} className="text-center">
                        <p className="text-3xl font-bold text-dark-primary mb-2">
                          {result.value}
                        </p>
                        <p className="text-dark-light">
                          {result.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Sidebar */}
            <div className="space-y-6">
              {/* Technologies */}
              {projectData.technologies && projectData.technologies.length > 0 && (
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-bold text-dark-primary mb-4 flex items-center gap-2">
                    <Code className="w-5 h-5" />
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {projectData.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="text-sm px-3 py-1 bg-beige-light text-dark-primary rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Project URL */}
              {projectData.project_url && (
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-bold text-dark-primary mb-4 flex items-center gap-2">
                    <ExternalLink className="w-5 h-5" />
                    Voir le site
                  </h3>
                  <a
                    href={projectData.project_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-dark-primary text-beige-primary rounded-md hover:bg-dark-light text-center font-medium transition-colors"
                  >
                    Visiter le projet
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}

              {/* CTA */}
              <div className="bg-beige-light p-6 rounded-lg">
                <h3 className="text-lg font-bold text-dark-primary mb-3 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  Vous avez un projet similaire ?
                </h3>
                <p className="text-dark-light mb-4 text-sm">
                  Discutons de vos besoins et de la manière dont nous pouvons vous aider.
                </p>
                <Link
                  href="/contact?service=devis"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-dark-primary text-beige-primary rounded-md hover:bg-dark-light text-center font-medium transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Demander un devis
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects && relatedProjects.length > 0 && (
        <section className="section-padding bg-beige-light">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-dark-primary mb-8 text-center">
              Projets similaires
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedProjects.map((related: any) => {
                const relatedImage = related.project_media?.[0]?.url;
                return (
                  <Link
                    key={related.id}
                    href={`/realisations/${related.slug}`}
                    className="block bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                  >
                    <div className="relative w-full h-48 bg-gray-100">
                      {relatedImage ? (
                        <Image
                          src={relatedImage}
                          alt={related.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-beige-light">
                          <Folder className="w-12 h-12 text-dark-light" />
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-dark-primary mb-2">
                        {related.title}
                      </h3>
                      {related.client_name && (
                        <p className="text-sm text-dark-light">
                          {related.client_name}
                        </p>
                      )}
                    </div>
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
