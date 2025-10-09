'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { useInView } from '@/hooks/useInView';
import { STATS } from '@/lib/constants';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { threshold: 0.1, triggerOnce: true });

  return (
    <section ref={ref} className="hero-section section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Transformez votre présence digitale avec les dernières technologies
          </h1>
          <p className="text-lg md:text-xl text-dark-light mb-8 text-balance">
            Oryzen accompagne les PME dans leur modernisation web : développement React/Next.js,
            automatisations IA, chatbots intelligents.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/devis">
              <Button variant="primary" size="lg">
                Demander un devis
              </Button>
            </Link>
            <Link href="/realisations">
              <Button variant="outline" size="lg">
                Voir nos réalisations
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          >
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-dark-primary mb-2">
                  {stat.number}
                  {stat.suffix}
                </div>
                <div className="text-dark-light">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
