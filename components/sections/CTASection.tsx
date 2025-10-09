'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { useInView } from '@/hooks/useInView';

export function CTASection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { threshold: 0.1, triggerOnce: true });

  return (
    <section ref={ref} className="section-padding bg-dark-primary text-beige-light">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-beige-primary">
            Prêt à transformer votre présence digitale ?
          </h2>
          <p className="text-lg mb-8 text-beige-light">
            Obtenez un devis personnalisé en quelques minutes. Notre équipe vous accompagne
            de la conception à la mise en ligne.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/devis">
              <Button variant="secondary" size="lg">
                Obtenir un devis gratuit
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="border-beige-primary text-beige-primary hover:bg-beige-primary hover:text-dark-primary">
                Nous contacter
              </Button>
            </Link>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-beige-primary">✓</span>
              <span>Réponse sous 24h</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-beige-primary">✓</span>
              <span>Sans engagement</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-beige-primary">✓</span>
              <span>Conseils personnalisés</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
