import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Oryzen - Agence Web & IA | Développement React, Automatisations, Chatbots',
    template: '%s | Oryzen'
  },
  description: 'Agence web spécialisée développement React/Next.js, automatisations IA et chatbots. Transformez votre présence digitale avec les dernières technologies.',
  keywords: ['agence web', 'développement React', 'automatisations IA', 'chatbots', 'Next.js', 'TypeScript', 'n8n', 'transformation digitale', 'PME'],
  authors: [{ name: 'Oryzen' }],
  creator: 'Oryzen',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://oryzen.fr',
    siteName: 'Oryzen',
    title: 'Oryzen - Agence Web & IA',
    description: 'Agence web spécialisée développement moderne et solutions IA',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Oryzen - Agence Web & IA'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oryzen - Agence Web & IA',
    description: 'Agence web spécialisée développement moderne et solutions IA'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
