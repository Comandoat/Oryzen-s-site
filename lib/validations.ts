import { z } from 'zod';

export const contactFormSchema = z.object({
  nom: z.string().min(2, 'Nom requis (min. 2 caractères)'),
  email: z.string().email('Email invalide'),
  entreprise: z.string().min(2, 'Entreprise requise'),
  telephone: z.string().regex(
    /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/,
    'Téléphone invalide (format français)'
  ),
  projet: z.enum(['developpement', 'refonte', 'automatisation', 'chatbot', 'autre'], {
    errorMap: () => ({ message: 'Sélectionnez un type de projet' })
  }),
  budget: z.enum(['<5k', '5k-15k', '15k-50k', '>50k'], {
    errorMap: () => ({ message: 'Sélectionnez un budget' })
  }),
  message: z.string().min(20, 'Message trop court (min. 20 caractères)'),
  timeline: z.enum(['urgent', '1-2mois', '3-6mois', 'flexible'], {
    errorMap: () => ({ message: 'Sélectionnez un délai' })
  }),
  gdpr: z.boolean().refine(val => val === true, 'Acceptation RGPD requise')
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const devisFormSchema = z.object({
  nom: z.string().min(2, 'Nom requis'),
  email: z.string().email('Email invalide'),
  entreprise: z.string().min(2, 'Entreprise requise'),
  telephone: z.string().regex(/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/, 'Téléphone invalide'),
  projectType: z.enum(['vitrine', 'ecommerce', 'webapp', 'refonte'], {
    errorMap: () => ({ message: 'Sélectionnez un type' })
  }),
  complexity: z.enum(['simple', 'standard', 'complexe'], {
    errorMap: () => ({ message: 'Sélectionnez une complexité' })
  }),
  features: z.array(z.string()).optional(),
  timeline: z.enum(['urgent', 'standard', 'flexible'], {
    errorMap: () => ({ message: 'Sélectionnez un délai' })
  }),
  budget: z.enum(['<5k', '5k-15k', '15k-50k', '>50k'], {
    errorMap: () => ({ message: 'Sélectionnez un budget' })
  }),
  message: z.string().min(10, 'Message trop court'),
  gdpr: z.boolean().refine(val => val === true, 'Acceptation RGPD requise')
});

export type DevisFormData = z.infer<typeof devisFormSchema>;
