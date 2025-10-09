'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Card, CardContent } from '@/components/ui/Card';

const PROJECT_TYPE_OPTIONS = [
  { value: '', label: 'Sélectionnez un type' },
  { value: 'developpement', label: 'Développement web' },
  { value: 'refonte', label: 'Refonte de site' },
  { value: 'automatisation', label: 'Automatisation IA' },
  { value: 'chatbot', label: 'Chatbot IA' },
  { value: 'autre', label: 'Autre' }
];

const BUDGET_OPTIONS = [
  { value: '', label: 'Sélectionnez un budget' },
  { value: '<5k', label: 'Moins de 5 000€' },
  { value: '5k-15k', label: '5 000€ - 15 000€' },
  { value: '15k-50k', label: '15 000€ - 50 000€' },
  { value: '>50k', label: 'Plus de 50 000€' }
];

const TIMELINE_OPTIONS = [
  { value: '', label: 'Sélectionnez un délai' },
  { value: 'urgent', label: 'Urgent (< 1 mois)' },
  { value: '1-2mois', label: '1-2 mois' },
  { value: '3-6mois', label: '3-6 mois' },
  { value: 'flexible', label: 'Flexible' }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    entreprise: '',
    telephone: '',
    projet: '',
    budget: '',
    timeline: '',
    message: '',
    gdpr: false
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // TODO: Intégration Supabase
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Contact form submitted:', formData);
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="section-padding bg-beige-light min-h-screen flex items-center justify-center">
        <Card className="max-w-2xl mx-auto text-center">
          <CardContent className="pt-8 pb-8">
            <div className="text-5xl mb-4">✓</div>
            <h2 className="text-2xl font-bold mb-4 text-dark-primary">Message envoyé !</h2>
            <p className="text-dark-light mb-6">
              Merci pour votre message. Notre équipe vous contactera sous 24h.
            </p>
            <Button variant="primary" onClick={() => setSubmitted(false)}>
              Envoyer un nouveau message
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-beige-light">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contactez-nous</h1>
            <p className="text-lg text-dark-light max-w-2xl mx-auto">
              Parlons de votre projet. Notre équipe est à votre écoute pour vous accompagner.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl mb-3">📧</div>
                    <h3 className="font-semibold text-dark-primary mb-2">Email</h3>
                    <a href="mailto:contact@oryzen.fr" className="text-dark-light hover:text-dark-primary">
                      contact@oryzen.fr
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl mb-3">📞</div>
                    <h3 className="font-semibold text-dark-primary mb-2">Téléphone</h3>
                    <a href="tel:+33123456789" className="text-dark-light hover:text-dark-primary">
                      +33 1 23 45 67 89
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl mb-3">📍</div>
                    <h3 className="font-semibold text-dark-primary mb-2">Localisation</h3>
                    <p className="text-dark-light">Paris, France</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-dark-primary text-beige-light">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-beige-primary mb-3">Horaires</h3>
                  <p className="text-sm mb-2">Lundi - Vendredi : 9h - 18h</p>
                  <p className="text-sm text-beige-light/80">Réponse sous 24h garantie</p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="pt-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Nom complet"
                        value={formData.nom}
                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                        required
                      />
                      <Input
                        label="Email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Entreprise"
                        value={formData.entreprise}
                        onChange={(e) => setFormData({ ...formData, entreprise: e.target.value })}
                        required
                      />
                      <Input
                        label="Téléphone"
                        type="tel"
                        value={formData.telephone}
                        onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                        required
                      />
                    </div>

                    <Select
                      label="Type de projet"
                      options={PROJECT_TYPE_OPTIONS}
                      value={formData.projet}
                      onChange={(e) => setFormData({ ...formData, projet: e.target.value })}
                      required
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Select
                        label="Budget estimé"
                        options={BUDGET_OPTIONS}
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        required
                      />
                      <Select
                        label="Délai souhaité"
                        options={TIMELINE_OPTIONS}
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        required
                      />
                    </div>

                    <Textarea
                      label="Votre message"
                      placeholder="Décrivez votre projet, vos besoins, vos objectifs..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />

                    <label className="flex items-start space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.gdpr}
                        onChange={(e) => setFormData({ ...formData, gdpr: e.target.checked })}
                        required
                        className="mt-1 rounded border-beige-dark text-dark-primary focus:ring-beige-primary"
                      />
                      <span className="text-sm text-dark-light">
                        J'accepte que mes données soient traitées conformément à la{' '}
                        <a href="/politique-confidentialite" className="text-dark-primary underline">
                          politique de confidentialité
                        </a>
                      </span>
                    </label>

                    <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
                      Envoyer mon message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
