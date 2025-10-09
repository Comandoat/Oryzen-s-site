import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const supabase = createRouteHandlerClient({ cookies });
    const body = await request.json();

    // Validation basique
    const { nom, email, entreprise, telephone, message, calculator } = body;
    if (!nom || !email || !calculator) {
      return NextResponse.json(
        { error: 'Données manquantes (nom, email, calculator requis)' },
        { status: 400 }
      );
    }

    // Générer un numéro de devis unique
    const year = new Date().getFullYear();
    const month = String(new Date().getMonth() + 1).padStart(2, '0');
    const random = Math.floor(1000 + Math.random() * 9000);
    const quote_number = `DEV-${year}${month}-${random}`;

    // Calculer le prix estimé (moyenne de la fourchette)
    const estimatedMin = calculator.estimatedPrice?.min || 5000;
    const estimatedMax = calculator.estimatedPrice?.max || 10000;
    const estimated_price = Math.round((estimatedMin + estimatedMax) / 2);

    // Préparer les métadonnées complètes du devis
    const metadata = {
      projectType: calculator.projectType || 'vitrine',
      complexity: calculator.complexity || 'standard',
      timeline: calculator.timeline || 'standard',
      budget: calculator.budget || '5k-15k',
      features: calculator.features || [],
      deliveryTime: calculator.deliveryTime || '1-2 mois',
      confidence: calculator.confidence || 0.8,
      estimatedPrice: calculator.estimatedPrice || { min: estimatedMin, max: estimatedMax },
      message: message || null,
      currency: 'EUR',
      taxRate: 20, // TVA française 20%
      submittedAt: new Date().toISOString(),
    };

    // Services sélectionnés (pour la colonne services_selected)
    const services_selected = {
      type: calculator.projectType || 'vitrine',
      features: calculator.features || [],
      description: message || '',
    };

    // Insérer dans la table quotes (structure réelle)
    const quoteData = {
      quote_number,
      status: 'draft', // Nouveau devis en brouillon
      client_name: nom,
      client_email: email,
      client_phone: telephone || null,
      client_company: entreprise || null,
      services_selected, // jsonb requis
      total_amount: estimated_price,
      discount_amount: null,
      final_amount: estimated_price,
      expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // +30 jours
      notes: null,
      admin_notes: null,
      metadata, // jsonb avec toutes les infos calculateur
    };

    const { data, error } = await supabase
      .from('quotes')
      .insert(quoteData as any)
      .select()
      .single();

    if (error) {
      console.error('Erreur Supabase insert quotes:', error);
      throw error;
    }

    return NextResponse.json({
      success: true,
      message: 'Demande de devis enregistrée avec succès',
      quote: data,
    });
  } catch (error: any) {
    console.error('Erreur API /api/devis:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur lors de l\'enregistrement du devis' },
      { status: 500 }
    );
  }
}
