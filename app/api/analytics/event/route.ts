import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      session_id,
      event_type,
      event_category,
      event_label,
      event_value,
      page_path,
      element_clicked,
      metadata
    } = body;

    if (!session_id || !event_type) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Trouver session UUID
    const { data: session } = await supabaseAdmin
      .from('visitor_sessions')
      .select('id')
      .eq('session_id', session_id)
      .single();

    if (!session) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    // Insérer event
    const { error: eventError } = await supabaseAdmin
      .from('visitor_events')
      .insert({
        session_id: session.id,
        event_type,
        event_category: event_category || null,
        event_label: event_label || null,
        event_value: event_value || null,
        page_path: page_path || null,
        element_clicked: element_clicked || null,
        metadata: metadata || null
      });

    if (eventError) throw eventError;

    // Si conversion, mettre à jour session
    if (event_category === 'conversion') {
      await supabaseAdmin
        .from('visitor_sessions')
        .update({
          converted: true,
          conversion_type: event_type
        })
        .eq('id', session.id);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error tracking event:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
