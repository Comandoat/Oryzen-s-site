import Link from 'next/link';

const FOOTER_LINKS = {
  services: [
    { href: '/services/developpement-web', label: 'Développement Web' },
    { href: '/services/refonte-sites', label: 'Refonte de Sites' },
    { href: '/services/automatisations-ia', label: 'Automatisations IA' },
    { href: '/services/chatbots-ia', label: 'Chatbots IA' }
  ],
  entreprise: [
    { href: '/agence', label: 'À propos' },
    { href: '/realisations', label: 'Nos réalisations' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' }
  ],
  legal: [
    { href: '/mentions-legales', label: 'Mentions légales' },
    { href: '/politique-confidentialite', label: 'Confidentialité' }
  ]
};

const SOCIAL_LINKS = [
  { href: 'https://linkedin.com', label: 'LinkedIn', icon: 'linkedin' },
  { href: 'https://github.com', label: 'GitHub', icon: 'github' }
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-primary text-beige-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-beige-primary mb-4">Oryzen</h3>
            <p className="text-sm mb-4">
              Agence web spécialisée en développement moderne et solutions IA.
              Transformez votre présence digitale.
            </p>
            <div className="flex space-x-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-beige-light hover:text-beige-primary transition-colors"
                  aria-label={social.label}
                >
                  <span className="sr-only">{social.label}</span>
                  {/* Icons SVG à ajouter si besoin */}
                  📱
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-beige-primary font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-beige-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <h4 className="text-beige-primary font-semibold mb-4">Entreprise</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.entreprise.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-beige-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-beige-primary font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:contact@oryzen.fr" className="hover:text-beige-primary transition-colors">
                  contact@oryzen.fr
                </a>
              </li>
              <li>
                <a href="tel:+33123456789" className="hover:text-beige-primary transition-colors">
                  +33 1 23 45 67 89
                </a>
              </li>
              <li>Paris, France</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-dark-light">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; {currentYear} Oryzen. Tous droits réservés.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              {FOOTER_LINKS.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-beige-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
