'use client';

import { useState } from 'react';

export interface DevisCalculatorState {
  projectType: 'vitrine' | 'ecommerce' | 'webapp' | 'refonte' | '';
  complexity: 'simple' | 'standard' | 'complexe' | '';
  features: string[];
  timeline: 'urgent' | 'standard' | 'flexible' | '';
  budget: '<5k' | '5k-15k' | '15k-50k' | '>50k' | '';
}

export interface PriceEstimate {
  estimatedPrice: { min: number; max: number };
  deliveryTime: string;
  confidence: number;
}

const PROJECT_TYPE_PRICING = {
  vitrine: { base: 3500, multiplier: 1.0 },
  ecommerce: { base: 8000, multiplier: 1.5 },
  webapp: { base: 12000, multiplier: 2.0 },
  refonte: { base: 5000, multiplier: 1.2 }
};

const COMPLEXITY_MULTIPLIERS = {
  simple: 1.0,
  standard: 1.5,
  complexe: 2.2
};

const FEATURE_PRICING: Record<string, number> = {
  cms: 1500,
  multilingual: 2000,
  ecommerce: 5000,
  auth: 2500,
  api: 3000,
  analytics: 800,
  newsletter: 500,
  chat: 1200
};

export function useDevisCalculator() {
  const [state, setState] = useState<DevisCalculatorState>({
    projectType: '',
    complexity: '',
    features: [],
    timeline: '',
    budget: ''
  });

  const calculateEstimate = (): PriceEstimate | null => {
    if (!state.projectType || !state.complexity) return null;

    const projectConfig = PROJECT_TYPE_PRICING[state.projectType];
    const complexityMult = COMPLEXITY_MULTIPLIERS[state.complexity];
    
    const featuresPrice = state.features.reduce((sum, feature) => {
      return sum + (FEATURE_PRICING[feature] || 0);
    }, 0);

    const basePrice = projectConfig.base * projectConfig.multiplier * complexityMult;
    const totalPrice = basePrice + featuresPrice;

    const timelineMultiplier = state.timeline === 'urgent' ? 1.3 : 1.0;
    const finalPrice = totalPrice * timelineMultiplier;

    const deliveryWeeks = state.timeline === 'urgent' ? 3 : state.timeline === 'standard' ? 6 : 10;

    return {
      estimatedPrice: {
        min: Math.round(finalPrice * 0.9),
        max: Math.round(finalPrice * 1.1)
      },
      deliveryTime: `${deliveryWeeks} semaines`,
      confidence: 0.85
    };
  };

  const updateField = <K extends keyof DevisCalculatorState>(
    field: K,
    value: DevisCalculatorState[K]
  ) => {
    setState(prev => ({ ...prev, [field]: value }));
  };

  const toggleFeature = (feature: string) => {
    setState(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  return {
    state,
    updateField,
    toggleFeature,
    calculateEstimate
  };
}
