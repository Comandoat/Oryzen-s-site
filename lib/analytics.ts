import { supabaseAdmin } from './supabase-admin';
import type { Database } from './database.types';

type VisitorSession = Database['public']['Tables']['visitor_sessions']['Row'];
type PageView = Database['public']['Tables']['page_views']['Row'];
type VisitorEvent = Database['public']['Tables']['visitor_events']['Row'];

export interface VisitorSessionData {
  session_id: string;
  ip_address?: string;
  user_agent?: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  country?: string;
  city?: string;
  language?: string;
}

export interface PageViewData {
  page_path: string;
  page_title?: string;
  time_on_page?: number;
  scroll_depth?: number;
  total_pages_viewed: number;
}

export interface EventData {
  event_type: string;
  event_category?: string;
  event_label?: string;
  event_value?: number;
  page_path?: string;
  element_clicked?: string;
  metadata?: Record<string, any>;
}

export class AnalyticsService {
  private static instance: AnalyticsService;

  static getInstance(): AnalyticsService {
    if (!AnalyticsService.instance) {
      AnalyticsService.instance = new AnalyticsService();
    }
    return AnalyticsService.instance;
  }

  // Tracking visiteur
  async trackVisitor(sessionData: VisitorSessionData) {
    try {
      const { data: session, error } = await supabaseAdmin
        .from('visitor_sessions')
        .upsert(
          {
            session_id: sessionData.session_id,
            ip_address: sessionData.ip_address || null,
            user_agent: sessionData.user_agent || null,
            referrer: sessionData.referrer || null,
            utm_source: sessionData.utm_source || null,
            utm_medium: sessionData.utm_medium || null,
            utm_campaign: sessionData.utm_campaign || null,
            device_type: this.detectDevice(sessionData.user_agent || ''),
            browser: this.detectBrowser(sessionData.user_agent || ''),
            os: this.detectOS(sessionData.user_agent || ''),
            country: sessionData.country || null,
            city: sessionData.city || null,
            language: sessionData.language || null,
            updated_at: new Date().toISOString()
          },
          {
            onConflict: 'session_id'
          }
        )
        .select()
        .single();

      if (error) throw error;
      return session;
    } catch (error) {
      console.error('Error tracking visitor:', error);
      return null;
    }
  }

  // Tracking page view
  async trackPageView(sessionId: string, pageData: PageViewData) {
    try {
      // Insérer page view
      const { error: pageViewError } = await supabaseAdmin
        .from('page_views')
        .insert({
          session_id: sessionId,
          page_path: pageData.page_path,
          page_title: pageData.page_title || null,
          time_on_page: pageData.time_on_page || null,
          scroll_depth: pageData.scroll_depth || null
        });

      if (pageViewError) throw pageViewError;

      // Mettre à jour compteur pages vues session
      const { error: sessionError } = await supabaseAdmin
        .from('visitor_sessions')
        .update({
          pages_viewed: pageData.total_pages_viewed,
          bounced: pageData.total_pages_viewed === 1,
          updated_at: new Date().toISOString()
        })
        .eq('id', sessionId);

      if (sessionError) throw sessionError;
      return true;
    } catch (error) {
      console.error('Error tracking page view:', error);
      return false;
    }
  }

  // Tracking event
  async trackEvent(sessionId: string, eventData: EventData) {
    try {
      const { error } = await supabaseAdmin
        .from('visitor_events')
        .insert({
          session_id: sessionId,
          event_type: eventData.event_type,
          event_category: eventData.event_category || null,
          event_label: eventData.event_label || null,
          event_value: eventData.event_value || null,
          page_path: eventData.page_path || null,
          element_clicked: eventData.element_clicked || null,
          metadata: eventData.metadata || null
        });

      if (error) throw error;

      // Si événement de conversion, marquer session
      if (eventData.event_category === 'conversion') {
        await supabaseAdmin
          .from('visitor_sessions')
          .update({
            converted: true,
            conversion_type: eventData.event_type
          })
          .eq('id', sessionId);
      }

      return true;
    } catch (error) {
      console.error('Error tracking event:', error);
      return false;
    }
  }

  // Helpers détection device/browser/OS
  private detectDevice(userAgent: string): 'desktop' | 'mobile' | 'tablet' {
    if (/tablet|ipad/i.test(userAgent)) return 'tablet';
    if (/mobile|phone|android|iphone/i.test(userAgent)) return 'mobile';
    return 'desktop';
  }

  private detectBrowser(userAgent: string): string {
    if (userAgent.includes('Edg')) return 'Edge';
    if (userAgent.includes('Chrome')) return 'Chrome';
    if (userAgent.includes('Firefox')) return 'Firefox';
    if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) return 'Safari';
    if (userAgent.includes('Opera') || userAgent.includes('OPR')) return 'Opera';
    return 'Other';
  }

  private detectOS(userAgent: string): string {
    if (userAgent.includes('Windows')) return 'Windows';
    if (userAgent.includes('Mac OS')) return 'macOS';
    if (userAgent.includes('Linux')) return 'Linux';
    if (userAgent.includes('Android')) return 'Android';
    if (userAgent.includes('iOS') || userAgent.includes('iPhone') || userAgent.includes('iPad')) return 'iOS';
    return 'Other';
  }

  // Récupération analytics pour admin
  async getAnalyticsSummary(startDate: Date, endDate: Date) {
    try {
      // Visiteurs uniques
      const { data: sessions, error: sessionsError } = await supabaseAdmin
        .from('visitor_sessions')
        .select('id, created_at, country, device_type, converted')
        .gte('created_at', startDate.toISOString())
        .lte('created_at', endDate.toISOString());

      if (sessionsError) throw sessionsError;

      // Pages vues
      const { data: pageViews, error: pageViewsError } = await supabaseAdmin
        .from('page_views')
        .select('id, page_path, created_at')
        .gte('created_at', startDate.toISOString())
        .lte('created_at', endDate.toISOString());

      if (pageViewsError) throw pageViewsError;

      // Events
      const { data: events, error: eventsError } = await supabaseAdmin
        .from('visitor_events')
        .select('id, event_type, event_category, created_at')
        .gte('created_at', startDate.toISOString())
        .lte('created_at', endDate.toISOString());

      if (eventsError) throw eventsError;

      return {
        unique_visitors: sessions?.length || 0,
        total_page_views: pageViews?.length || 0,
        total_events: events?.length || 0,
        conversions: sessions?.filter((s) => s.converted).length || 0,
        bounce_rate: this.calculateBounceRate(sessions || []),
        top_countries: this.getTopCountries(sessions || []),
        device_breakdown: this.getDeviceBreakdown(sessions || []),
        top_pages: this.getTopPages(pageViews || [])
      };
    } catch (error) {
      console.error('Error getting analytics summary:', error);
      return null;
    }
  }

  // Helpers calculs
  private calculateBounceRate(sessions: any[]): number {
    if (sessions.length === 0) return 0;
    const bounced = sessions.filter((s) => s.bounced).length;
    return Math.round((bounced / sessions.length) * 100);
  }

  private getTopCountries(sessions: any[]): { country: string; count: number }[] {
    const countryCounts: Record<string, number> = {};
    sessions.forEach((s) => {
      if (s.country) {
        countryCounts[s.country] = (countryCounts[s.country] || 0) + 1;
      }
    });
    return Object.entries(countryCounts)
      .map(([country, count]) => ({ country, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
  }

  private getDeviceBreakdown(sessions: any[]): Record<string, number> {
    const deviceCounts: Record<string, number> = { desktop: 0, mobile: 0, tablet: 0 };
    sessions.forEach((s) => {
      if (s.device_type) {
        deviceCounts[s.device_type] = (deviceCounts[s.device_type] || 0) + 1;
      }
    });
    return deviceCounts;
  }

  private getTopPages(pageViews: any[]): { page: string; views: number }[] {
    const pageCounts: Record<string, number> = {};
    pageViews.forEach((pv) => {
      if (pv.page_path) {
        pageCounts[pv.page_path] = (pageCounts[pv.page_path] || 0) + 1;
      }
    });
    return Object.entries(pageCounts)
      .map(([page, views]) => ({ page, views }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 10);
  }
}

// Export singleton
export const analyticsService = AnalyticsService.getInstance();
