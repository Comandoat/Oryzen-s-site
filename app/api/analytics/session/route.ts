import { NextRequest, NextResponse } from 'next/server';
import { analyticsService } from '@/lib/analytics';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      session_id,
      referrer,
      utm_source,
      utm_medium,
      utm_campaign,
      language
    } = body;

    if (!session_id) {
      return NextResponse.json({ error: 'Missing session_id' }, { status: 400 });
    }

    // Extraire IP et user agent
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || undefined;
    const userAgent = request.headers.get('user-agent') || undefined;

    // Tracker session
    const session = await analyticsService.trackVisitor({
      session_id,
      ip_address: ip,
      user_agent: userAgent,
      referrer,
      utm_source,
      utm_medium,
      utm_campaign,
      language
    });

    return NextResponse.json({ success: true, session });
  } catch (error) {
    console.error('Error tracking session:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
