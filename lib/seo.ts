export interface SchemaOrgWebsite {
  '@context': 'https://schema.org';
  '@type': 'WebSite';
  name: string;
  description: string;
  url: string;
}

export interface SchemaOrgOrganization {
  '@context': 'https://schema.org';
  '@type': 'Organization';
  name: string;
  description: string;
  url: string;
  logo: string;
  contactPoint: {
    '@type': 'ContactPoint';
    telephone: string;
    contactType: string;
    email: string;
    areaServed: string;
    availableLanguage: string;
  };
  sameAs: string[];
}

export interface SchemaOrgService {
  '@context': 'https://schema.org';
  '@type': 'Service';
  name: string;
  description: string;
  provider: {
    '@type': 'Organization';
    name: string;
  };
  areaServed: string;
  serviceType: string;
}

export const websiteSchema: SchemaOrgWebsite = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Oryzen',
  description: 'Agence web spécialisée développement React/Next.js, automatisations IA et chatbots',
  url: 'https://oryzen.fr'
};

export const organizationSchema: SchemaOrgOrganization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Oryzen',
  description: 'Agence web spécialisée développement moderne et solutions IA',
  url: 'https://oryzen.fr',
  logo: 'https://oryzen.fr/logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+33-1-23-45-67-89',
    contactType: 'customer service',
    email: 'contact@oryzen.fr',
    areaServed: 'FR',
    availableLanguage: 'French'
  },
  sameAs: [
    'https://linkedin.com/company/oryzen',
    'https://github.com/oryzen'
  ]
};

export function generateServiceSchema(serviceName: string, description: string): SchemaOrgService {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description,
    provider: {
      '@type': 'Organization',
      name: 'Oryzen'
    },
    areaServed: 'France',
    serviceType: 'Web Development'
  };
}
