export const COLORS = {
  BEIGE_PRIMARY: '#DDD0C8',
  BEIGE_LIGHT: '#E8DDD6',
  BEIGE_DARK: '#C7B8A8',
  DARK_PRIMARY: '#323232',
  DARK_LIGHT: '#4A4A4A',
  DARK_LIGHTER: '#6B6B6B'
} as const;

export interface Technology {
  name: string;
  level: 'expert' | 'avancé' | 'intermédiaire';
  description: string;
}

export const TECHNOLOGIES: Technology[] = [
  { name: 'React 18', level: 'expert', description: 'Server Components, Concurrent Features' },
  { name: 'Next.js 14', level: 'expert', description: 'App Router, RSC, optimisations' },
  { name: 'TypeScript', level: 'expert', description: 'Typage strict, interfaces robustes' },
  { name: 'Tailwind CSS', level: 'expert', description: 'Utility-first, design system' },
  { name: 'Framer Motion', level: 'avancé', description: 'Animations fluides' },
  { name: 'n8n', level: 'expert', description: 'Automatisations workflows' },
  { name: 'Supabase', level: 'avancé', description: 'Backend as a Service' }
];

export type ServiceCategory = 'developpement' | 'refonte' | 'automatisation' | 'chatbot';

export interface ServiceData {
  id: string;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  priceRange: string;
  deliveryTime: string;
  icon: string;
  slug: string;
}

export const SERVICES: ServiceData[] = [
  {
    id: 'dev-web',
    title: 'Développement Web',
    description: 'Sites modernes React/Next.js, TypeScript, performances optimisées',
    features: ['React 18 + Next.js 14', 'TypeScript strict', 'Design responsive', 'SEO optimisé'],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    priceRange: '3 500€ - 20 000€',
    deliveryTime: '3-10 semaines',
    icon: 'Code2',
    slug: 'developpement-web'
  },
  {
    id: 'refonte',
    title: 'Refonte de Sites',
    description: 'Modernisation complète : UX/UI, performances, migration technique',
    features: ['Audit complet', 'Migration données', 'Zero downtime', 'Formation équipe'],
    technologies: ['Next.js', 'Migration', 'SEO', 'Analytics'],
    priceRange: '5 000€ - 25 000€',
    deliveryTime: '4-12 semaines',
    icon: 'RefreshCw',
    slug: 'refonte-sites'
  },
  {
    id: 'automation',
    title: 'Automatisations IA',
    description: 'Workflows n8n, intégrations APIs, processus métier automatisés',
    features: ['n8n workflows', 'APIs custom', 'Intégrations CRM', 'Monitoring 24/7'],
    technologies: ['n8n', 'APIs', 'OpenAI', 'Webhooks'],
    priceRange: '2 000€ - 15 000€',
    deliveryTime: '2-8 semaines',
    icon: 'Bot',
    slug: 'automatisations-ia'
  },
  {
    id: 'chatbot',
    title: 'Chatbots IA',
    description: 'Assistants conversationnels intelligents, support client automatisé',
    features: ['GPT-4 integration', 'Multi-canal', 'Analytics avancées', 'Base connaissance'],
    technologies: ['OpenAI', 'LangChain', 'APIs', 'n8n'],
    priceRange: '3 000€ - 12 000€',
    deliveryTime: '3-6 semaines',
    icon: 'MessageSquare',
    slug: 'chatbots-ia'
  }
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Notre nouveau site nous a permis de doubler notre clientèle en 6 mois. L'expertise technique d'Oryzen est remarquable.",
    author: 'Sophie Dubois',
    role: 'Directrice',
    company: 'Cabinet Dubois & Associés'
  },
  {
    quote: "L'automatisation de nos processus nous a fait économiser 15h par semaine. ROI en moins de 4 mois.",
    author: 'Marc Lefebvre',
    role: 'Responsable IT',
    company: 'Solutions PME France'
  },
  {
    quote: "Équipe réactive, code de qualité, délais respectés. Exactement ce qu'on cherchait.",
    author: 'Amélie Martin',
    role: 'CMO',
    company: 'TechCorp Industries'
  }
];

export interface StatData {
  number: string;
  label: string;
  suffix?: string;
}

export const STATS: StatData[] = [
  { number: '50', label: 'Projets livrés', suffix: '+' },
  { number: '98', label: 'Clients satisfaits', suffix: '%' },
  { number: '15', label: 'Délai moyen (jours)', suffix: 'j' }
];
