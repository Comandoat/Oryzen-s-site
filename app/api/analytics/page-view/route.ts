import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      session_id,
      page_path,
      page_title,
      total_pages_viewed,
      time_on_page,
      scroll_depth
    } = body;

    if (!session_id || !page_path) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Trouver session UUID depuis session_id
    const { data: session } = await supabaseAdmin
      .from('visitor_sessions')
      .select('id')
      .eq('session_id', session_id)
      .single();

    if (!session) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    // Insérer page view
    const { error: pageViewError } = await supabaseAdmin
      .from('page_views')
      .insert({
        session_id: session.id,
        page_path,
        page_title: page_title || null,
        time_on_page: time_on_page || null,
        scroll_depth: scroll_depth || null
      });

    if (pageViewError) throw pageViewError;

    // Mettre à jour session
    const { error: sessionError } = await supabaseAdmin
      .from('visitor_sessions')
      .update({
        pages_viewed: total_pages_viewed,
        bounced: total_pages_viewed === 1,
        updated_at: new Date().toISOString()
      })
      .eq('id', session.id);

    if (sessionError) throw sessionError;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error tracking page view:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
