import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mentions Légales - Oryzen',
  description: 'Mentions légales du site Oryzen.fr - Informations légales et éditoriales.',
  robots: {
    index: false,
    follow: true
  }
};

export default function MentionsLegalesPage() {
  return (
    <div className="section-padding bg-white">
      <div className="max-w-4xl mx-auto prose prose-lg">
        <h1 className="text-4xl font-bold mb-8">Mentions Légales</h1>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Éditeur du site</h2>
          <p className="text-dark-light">
            <strong>Oryzen</strong><br />
            SASU au capital de 1 000€<br />
            Siège social : Paris, France<br />
            RCS Paris : [À compléter]<br />
            SIRET : [À compléter]<br />
            TVA : [À compléter]
          </p>
          <p className="text-dark-light mt-4">
            <strong>Directeur de publication :</strong> Raphaël [Nom]<br />
            <strong>Email :</strong> contact@oryzen.fr<br />
            <strong>Téléphone :</strong> +33 1 23 45 67 89
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Hébergement</h2>
          <p className="text-dark-light">
            Ce site est hébergé par :<br />
            <strong>Vercel Inc.</strong><br />
            440 N Barranca Ave #4133<br />
            Covina, CA 91723<br />
            États-Unis
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Propriété intellectuelle</h2>
          <p className="text-dark-light">
            L'ensemble des contenus présents sur le site Oryzen.fr (textes, images, graphismes, 
            logo, icônes, sons, logiciels) est la propriété exclusive d'Oryzen, à l'exception 
            des marques, logos ou contenus appartenant à d'autres sociétés partenaires ou auteurs.
          </p>
          <p className="text-dark-light mt-4">
            Toute reproduction, distribution, modification, adaptation, retransmission ou 
            publication de ces différents éléments est strictement interdite sans l'accord 
            exprès par écrit d'Oryzen.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Protection des données personnelles</h2>
          <p className="text-dark-light">
            Conformément au Règlement Général sur la Protection des Données (RGPD) et à la 
            loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, 
            de suppression et d'opposition aux données personnelles vous concernant.
          </p>
          <p className="text-dark-light mt-4">
            Pour exercer ces droits, veuillez nous contacter à : contact@oryzen.fr
          </p>
          <p className="text-dark-light mt-4">
            Pour plus d'informations, consultez notre{' '}
            <a href="/politique-confidentialite" className="text-dark-primary underline">
              Politique de Confidentialité
            </a>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Cookies</h2>
          <p className="text-dark-light">
            Ce site utilise des cookies strictement nécessaires au fonctionnement et à 
            l'amélioration de nos services (analytics). Aucun cookie publicitaire ou 
            de tracking tiers n'est utilisé.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Crédits</h2>
          <p className="text-dark-light">
            Design et développement : Oryzen<br />
            Technologies : React, Next.js 14, TypeScript, Tailwind CSS<br />
            Hébergement : Vercel
          </p>
        </section>
      </div>
    </div>
  );
}
