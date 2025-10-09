// Types générés depuis le schéma Supabase
// Générer avec: npx supabase gen types typescript --project-id xxx > lib/database.types.ts

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          role: 'admin' | 'super_admin';
          last_login: string | null;
          login_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['admin_profiles']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['admin_profiles']['Insert']>;
      };
      admin_login_logs: {
        Row: {
          id: string;
          admin_id: string | null;
          ip_address: string | null;
          user_agent: string | null;
          login_method: string;
          success: boolean;
          location_data: Json | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['admin_login_logs']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['admin_login_logs']['Insert']>;
      };
      visitor_sessions: {
        Row: {
          id: string;
          session_id: string;
          ip_address: string | null;
          user_agent: string | null;
          referrer: string | null;
          utm_source: string | null;
          utm_medium: string | null;
          utm_campaign: string | null;
          device_type: 'desktop' | 'mobile' | 'tablet' | null;
          browser: string | null;
          os: string | null;
          country: string | null;
          city: string | null;
          language: string | null;
          first_visit: boolean;
          pages_viewed: number;
          session_duration: number;
          bounced: boolean;
          converted: boolean;
          conversion_type: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['visitor_sessions']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['visitor_sessions']['Insert']>;
      };
      page_views: {
        Row: {
          id: string;
          session_id: string;
          page_path: string;
          page_title: string | null;
          time_on_page: number | null;
          scroll_depth: number | null;
          clicks_count: number;
          exit_page: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['page_views']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['page_views']['Insert']>;
      };
      visitor_events: {
        Row: {
          id: string;
          session_id: string;
          event_type: string;
          event_category: string | null;
          event_label: string | null;
          event_value: number | null;
          page_path: string | null;
          element_clicked: string | null;
          metadata: Json | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['visitor_events']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['visitor_events']['Insert']>;
      };
      services: {
        Row: {
          id: string;
          slug: string;
          title: string;
          short_description: string | null;
          full_description: string | null;
          icon: string | null;
          category: string | null;
          display_order: number;
          featured: boolean;
          active: boolean;
          seo_title: string | null;
          seo_description: string | null;
          seo_keywords: string[] | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['services']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['services']['Insert']>;
      };
      service_technologies: {
        Row: {
          id: string;
          service_id: string;
          name: string;
          level: 'débutant' | 'intermédiaire' | 'avancé' | 'expert' | null;
          description: string | null;
          logo_url: string | null;
          documentation_url: string | null;
          display_order: number;
        };
        Insert: Omit<Database['public']['Tables']['service_technologies']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['service_technologies']['Insert']>;
      };
      service_use_cases: {
        Row: {
          id: string;
          service_id: string;
          title: string;
          description: string | null;
          price_min: number | null;
          price_max: number | null;
          delivery_time_min: number | null;
          delivery_time_max: number | null;
          features: string[] | null;
          complexity: 'simple' | 'standard' | 'complexe' | null;
          popular: boolean;
          display_order: number;
        };
        Insert: Omit<Database['public']['Tables']['service_use_cases']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['service_use_cases']['Insert']>;
      };
      pricing_rules: {
        Row: {
          id: string;
          service_id: string | null;
          rule_name: string;
          rule_type: 'base_price' | 'complexity_multiplier' | 'feature_addon' | 'timeline_modifier';
          conditions: Json | null;
          price_impact: number | null;
          active: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['pricing_rules']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['pricing_rules']['Insert']>;
      };
      projects: {
        Row: {
          id: string;
          slug: string;
          title: string;
          client_name: string | null;
          client_company: string | null;
          category: string | null;
          status: 'draft' | 'published' | 'archived';
          featured: boolean;
          short_description: string | null;
          full_description: string | null;
          challenge: string | null;
          solution: string | null;
          project_url: string | null;
          launch_date: string | null;
          delivery_time_weeks: number | null;
          display_order: number;
          seo_title: string | null;
          seo_description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['projects']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['projects']['Insert']>;
      };
      project_technologies: {
        Row: {
          id: string;
          project_id: string;
          technology_name: string;
          technology_category: string | null;
          display_order: number;
        };
        Insert: Omit<Database['public']['Tables']['project_technologies']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['project_technologies']['Insert']>;
      };
      project_results: {
        Row: {
          id: string;
          project_id: string;
          metric_name: string;
          value_before: string | null;
          value_after: string | null;
          improvement_percentage: number | null;
          improvement_text: string | null;
          display_order: number;
        };
        Insert: Omit<Database['public']['Tables']['project_results']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['project_results']['Insert']>;
      };
      project_media: {
        Row: {
          id: string;
          project_id: string;
          media_type: 'image' | 'video' | 'screenshot';
          file_url: string;
          alt_text: string | null;
          caption: string | null;
          display_order: number;
          featured: boolean;
        };
        Insert: Omit<Database['public']['Tables']['project_media']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['project_media']['Insert']>;
      };
      testimonials: {
        Row: {
          id: string;
          project_id: string | null;
          client_name: string;
          client_role: string | null;
          client_company: string | null;
          quote: string;
          rating: number | null;
          avatar_url: string | null;
          featured: boolean;
          active: boolean;
          display_order: number;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['testimonials']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['testimonials']['Insert']>;
      };
      quotes: {
        Row: {
          id: string;
          quote_number: string;
          status: 'draft' | 'sent' | 'viewed' | 'accepted' | 'rejected' | 'expired';
          client_name: string;
          client_email: string;
          client_phone: string | null;
          client_company: string | null;
          project_type: string;
          project_complexity: 'simple' | 'standard' | 'complexe' | null;
          selected_features: string[] | null;
          timeline_preference: 'urgent' | 'standard' | 'flexible' | null;
          budget_range: string | null;
          project_description: string | null;
          estimated_price: number;
          confidence_score: number | null;
          delivery_time_weeks: number | null;
          viewed_at: string | null;
          view_count: number;
          last_viewed_ip: string | null;
          admin_notes: string | null;
          internal_cost: number | null;
          margin_percentage: number | null;
          assigned_to: string | null;
          expires_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['quotes']['Row'], 'id' | 'quote_number' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['quotes']['Insert']>;
      };
      quote_status_history: {
        Row: {
          id: string;
          quote_id: string;
          old_status: string | null;
          new_status: string;
          changed_by: string | null;
          notes: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['quote_status_history']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['quote_status_history']['Insert']>;
      };
      contact_submissions: {
        Row: {
          id: string;
          type: 'contact' | 'devis' | 'newsletter';
          name: string;
          email: string;
          phone: string | null;
          company: string | null;
          project_type: string | null;
          budget_range: string | null;
          timeline: string | null;
          message: string | null;
          ip_address: string | null;
          user_agent: string | null;
          referrer: string | null;
          utm_data: Json | null;
          status: 'new' | 'contacted' | 'qualified' | 'converted' | 'closed';
          admin_notes: string | null;
          assigned_to: string | null;
          response_sent: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['contact_submissions']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['contact_submissions']['Insert']>;
      };
      site_settings: {
        Row: {
          id: string;
          key: string;
          value: string | null;
          value_type: 'string' | 'number' | 'boolean' | 'json';
          category: string | null;
          description: string | null;
          updated_by: string | null;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['site_settings']['Row'], 'id' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['site_settings']['Insert']>;
      };
      dynamic_content: {
        Row: {
          id: string;
          section: string;
          content_key: string;
          content_value: Json;
          active: boolean;
          display_order: number;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['dynamic_content']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['dynamic_content']['Insert']>;
      };
    };
  };
}
