'use client';

import { useCallback, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Helper pour générer un ID de session unique
function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Helper pour obtenir/créer session ID depuis localStorage
function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') return '';
  
  const storageKey = 'oryzen_session_id';
  let sessionId = localStorage.getItem(storageKey);
  
  if (!sessionId) {
    sessionId = generateSessionId();
    localStorage.setItem(storageKey, sessionId);
  }
  
  return sessionId;
}

// Helper pour extraire UTM params
function getUTMParams(): { source?: string; medium?: string; campaign?: string } {
  if (typeof window === 'undefined') return {};
  
  const params = new URLSearchParams(window.location.search);
  return {
    source: params.get('utm_source') || undefined,
    medium: params.get('utm_medium') || undefined,
    campaign: params.get('utm_campaign') || undefined
  };
}

// Valeurs conversion par type
function getConversionValue(type: 'devis' | 'contact' | 'phone'): number {
  const values = {
    devis: 100,
    contact: 50,
    phone: 75
  };
  return values[type];
}

export const useAnalytics = () => {
  const [sessionId] = useState(() => getOrCreateSessionId());
  const pathname = usePathname();
  const [pagesViewed, setPagesViewed] = useState(1);

  // Initialiser session visiteur au premier chargement
  useEffect(() => {
    if (sessionId) {
      initSession();
    }
  }, [sessionId]);

  // Tracker changement de page
  useEffect(() => {
    if (pathname) {
      trackPageView(pathname, document.title);
      setPagesViewed((prev) => prev + 1);
    }
  }, [pathname]);

  const initSession = async () => {
    const utm = getUTMParams();
    
    await fetch('/api/analytics/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        session_id: sessionId,
        referrer: document.referrer || undefined,
        utm_source: utm.source,
        utm_medium: utm.medium,
        utm_campaign: utm.campaign,
        language: navigator.language,
        timestamp: Date.now()
      })
    });
  };

  const trackPageView = useCallback(
    async (path: string, title: string) => {
      await fetch('/api/analytics/page-view', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionId,
          page_path: path,
          page_title: title,
          total_pages_viewed: pagesViewed,
          timestamp: Date.now()
        })
      });
    },
    [sessionId, pagesViewed]
  );

  const trackEvent = useCallback(
    async (eventType: string, eventData: any) => {
      await fetch('/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionId,
          event_type: eventType,
          page_path: pathname,
          ...eventData,
          timestamp: Date.now()
        })
      });
    },
    [sessionId, pathname]
  );

  const trackConversion = useCallback(
    async (type: 'devis' | 'contact' | 'phone') => {
      await trackEvent('conversion', {
        event_category: 'conversion',
        conversion_type: type,
        event_value: getConversionValue(type)
      });
    },
    [trackEvent]
  );

  const trackCTAClick = useCallback(
    async (ctaLabel: string, ctaLocation: string) => {
      await trackEvent('cta_click', {
        event_category: 'engagement',
        event_label: ctaLabel,
        element_clicked: ctaLocation
      });
    },
    [trackEvent]
  );

  const trackFormStart = useCallback(
    async (formName: string) => {
      await trackEvent('form_start', {
        event_category: 'engagement',
        event_label: formName
      });
    },
    [trackEvent]
  );

  const trackFormSubmit = useCallback(
    async (formName: string, success: boolean) => {
      await trackEvent('form_submit', {
        event_category: success ? 'conversion' : 'engagement',
        event_label: formName,
        metadata: { success }
      });
    },
    [trackEvent]
  );

  return {
    sessionId,
    trackPageView,
    trackEvent,
    trackConversion,
    trackCTAClick,
    trackFormStart,
    trackFormSubmit
  };
};
