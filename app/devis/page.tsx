'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { useDevisCalculator } from '@/hooks/useDevisCalculator';
import { formatPrice } from '@/lib/utils';

const PROJECT_TYPE_OPTIONS = [
  { value: '', label: 'Sélectionnez un type' },
  { value: 'vitrine', label: 'Site Vitrine' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'webapp', label: 'Application Web' },
  { value: 'refonte', label: 'Refonte de site' }
];

const COMPLEXITY_OPTIONS = [
  { value: '', label: 'Sélectionnez une complexité' },
  { value: 'simple', label: 'Simple (5-10 pages)' },
  { value: 'standard', label: 'Standard (10-20 pages)' },
  { value: 'complexe', label: 'Complexe (20+ pages, features avancées)' }
];

const TIMELINE_OPTIONS = [
  { value: '', label: 'Sélectionnez un délai' },
  { value: 'urgent', label: 'Urgent (< 1 mois)' },
  { value: 'standard', label: 'Standard (1-2 mois)' },
  { value: 'flexible', label: 'Flexible (> 2 mois)' }
];

const BUDGET_OPTIONS = [
  { value: '', label: 'Sélectionnez un budget' },
  { value: '<5k', label: 'Moins de 5 000€' },
  { value: '5k-15k', label: '5 000€ - 15 000€' },
  { value: '15k-50k', label: '15 000€ - 50 000€' },
  { value: '>50k', label: 'Plus de 50 000€' }
];

const FEATURE_OPTIONS = [
  { value: 'cms', label: 'CMS / Gestion de contenu' },
  { value: 'multilingual', label: 'Multilingue' },
  { value: 'auth', label: 'Authentification utilisateurs' },
  { value: 'api', label: 'API / Intégrations' },
  { value: 'analytics', label: 'Analytics avancées' },
  { value: 'newsletter', label: 'Newsletter' },
  { value: 'chat', label: 'Chat / Support' }
];

export default function DevisPage() {
  const { state, updateField, toggleFeature, calculateEstimate } = useDevisCalculator();
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    entreprise: '',
    telephone: '',
    message: '',
    gdpr: false
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [quoteNumber, setQuoteNumber] = useState('');

  const estimate = calculateEstimate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      // Envoyer les données à l'API
      const response = await fetch('/api/devis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          calculator: {
            ...state,
            estimatedPrice: estimate?.estimatedPrice,
            deliveryTime: estimate?.deliveryTime,
            confidence: estimate?.confidence,
          },
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Erreur lors de l\'envoi du devis');
      }

      console.log('Devis enregistré:', result.quote);
      setQuoteNumber(result.quote.quote_number);
      setSubmitted(true);
    } catch (error: any) {
      console.error('Erreur handleSubmit:', error);
      setSubmitError(error.message || 'Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="section-padding bg-beige-light min-h-screen flex items-center justify-center">
        <Card className="max-w-2xl mx-auto text-center">
          <CardContent className="pt-8 pb-8">
            <div className="text-5xl mb-4">✓</div>
            <h2 className="text-2xl font-bold mb-4 text-dark-primary">Demande reçue !</h2>
            {quoteNumber && (
              <p className="text-lg font-semibold text-beige-primary bg-dark-primary rounded-md px-4 py-2 mb-4 inline-block">
                Numéro de devis : {quoteNumber}
              </p>
            )}
            <p className="text-dark-light mb-6">
              Merci pour votre demande de devis. Notre équipe vous contactera sous 24h avec
              une estimation détaillée et personnalisée.
            </p>
            <Button variant="primary" onClick={() => {
              setSubmitted(false);
              setQuoteNumber('');
            }}>
              Faire une nouvelle demande
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="section-padding bg-beige-light">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Demander un devis</h1>
          <p className="text-lg text-dark-light">
            Obtenez une estimation en temps réel et recevez un devis détaillé sous 24h
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>1. Configuration du projet</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select
                label="Type de projet"
                options={PROJECT_TYPE_OPTIONS}
                value={state.projectType}
                onChange={(e) => updateField('projectType', e.target.value as any)}
                required
              />

              <Select
                label="Complexité"
                options={COMPLEXITY_OPTIONS}
                value={state.complexity}
                onChange={(e) => updateField('complexity', e.target.value as any)}
                required
              />

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Fonctionnalités souhaitées
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {FEATURE_OPTIONS.map((feature) => (
                    <label key={feature.value} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={state.features.includes(feature.value)}
                        onChange={() => toggleFeature(feature.value)}
                        className="rounded border-beige-dark text-dark-primary focus:ring-beige-primary"
                      />
                      <span className="text-sm text-dark-light">{feature.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Délai souhaité"
                  options={TIMELINE_OPTIONS}
                  value={state.timeline}
                  onChange={(e) => updateField('timeline', e.target.value as any)}
                  required
                />

                <Select
                  label="Budget estimé"
                  options={BUDGET_OPTIONS}
                  value={state.budget}
                  onChange={(e) => updateField('budget', e.target.value as any)}
                  required
                />
              </div>
            </CardContent>
          </Card>

          {estimate && (
            <Card className="bg-dark-primary text-beige-light border-dark-primary">
              <CardHeader>
                <CardTitle className="text-beige-primary">Estimation instantanée</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-sm text-beige-light mb-2">Prix estimé</div>
                    <div className="text-2xl font-bold text-beige-primary">
                      {formatPrice(estimate.estimatedPrice.min)} - {formatPrice(estimate.estimatedPrice.max)}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-beige-light mb-2">Délai de livraison</div>
                    <div className="text-2xl font-bold text-beige-primary">{estimate.deliveryTime}</div>
                  </div>
                  <div>
                    <div className="text-sm text-beige-light mb-2">Confiance</div>
                    <div className="text-2xl font-bold text-beige-primary">
                      {Math.round(estimate.confidence * 100)}%
                    </div>
                  </div>
                </div>
                <p className="text-sm text-beige-light mt-4 text-center">
                  Cette estimation est indicative. Un devis détaillé vous sera envoyé après analyse.
                </p>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>2. Vos coordonnées</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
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

              <Textarea
                label="Décrivez votre projet"
                placeholder="Parlez-nous de votre projet, vos objectifs, contraintes..."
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
            </CardContent>
          </Card>

          {submitError && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-800 rounded-md">
              {submitError}
            </div>
          )}

          <div className="flex justify-center">
            <Button 
              type="submit" 
              variant="primary" 
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Envoi en cours...' : 'Envoyer ma demande de devis'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
