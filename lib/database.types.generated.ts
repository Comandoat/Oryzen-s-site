export type Json =export type Json =

  | string  | string

  | number  | number

  | boolean  | boolean

  | null  | null

  | { [key: string]: Json | undefined }  | { [key: string]: Json | undefined }

  | Json[]  | Json[]



export type Database = {export type Database = {

  // Allows to automatically instantiate createClient with right options  // Allows to automatically instantiate createClient with right options

  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)

  __InternalSupabase: {  __InternalSupabase: {

    PostgrestVersion: "13.0.5"    PostgrestVersion: "13.0.5"

  }  }

  public: {  public: {

    Tables: {    Tables: { Json =

      quotes: {  | string

        Row: {  | number

          admin_notes: string | null  | boolean

          client_company: string | null  | null

          client_email: string  | { [key: string]: Json | undefined }

          client_name: string | null  | Json[]

          client_phone: string | null

          created_at: string | nullexport interface Database {

          discount_amount: number | null  public: {

          expires_at: string | null    Tables: {

          final_amount: number      admin_profiles: {

          id: string        Row: {

          metadata: Json | null          id: string

          notes: string | null          email: string

          quote_number: string          full_name: string | null

          responded_at: string | null          role: 'super_admin' | 'admin' | 'moderator'

          sent_at: string | null          is_active: boolean

          services_selected: Json          last_login_at: string | null

          session_id: string | null          created_at: string

          status: string | null          updated_at: string

          total_amount: number        }

          updated_at: string | null        Insert: {

          viewed_at: string | null          id: string

        }          email: string

        Insert: {          full_name?: string | null

          admin_notes?: string | null          role?: 'super_admin' | 'admin' | 'moderator'

          client_company?: string | null          is_active?: boolean

          client_email: string          last_login_at?: string | null

          client_name?: string | null          created_at?: string

          client_phone?: string | null          updated_at?: string

          created_at?: string | null        }

          discount_amount?: number | null        Update: {

          expires_at?: string | null          id?: string

          final_amount: number          email?: string

          id?: string          full_name?: string | null

          metadata?: Json | null          role?: 'super_admin' | 'admin' | 'moderator'

          notes?: string | null          is_active?: boolean

          quote_number: string          last_login_at?: string | null

          responded_at?: string | null          created_at?: string

          sent_at?: string | null          updated_at?: string

          services_selected?: Json        }

          session_id?: string | null        Relationships: []

          status?: string | null      }

          total_amount: number      admin_email_whitelist: {

          updated_at?: string | null        Row: {

          viewed_at?: string | null          id: string

        }          email: string

        Update: {          added_by: string | null

          admin_notes?: string | null          added_at: string | null

          client_company?: string | null          is_active: boolean | null

          client_email?: string          notes: string | null

          client_name?: string | null        }

          client_phone?: string | null        Insert: {

          created_at?: string | null          id?: string

          discount_amount?: number | null          email: string

          expires_at?: string | null          added_by?: string | null

          final_amount?: number          added_at?: string | null

          id?: string          is_active?: boolean | null

          metadata?: Json | null          notes?: string | null

          notes?: string | null        }

          quote_number?: string        Update: {

          responded_at?: string | null          id?: string

          sent_at?: string | null          email?: string

          services_selected?: Json          added_by?: string | null

          session_id?: string | null          added_at?: string | null

          status?: string | null          is_active?: boolean | null

          total_amount?: number          notes?: string | null

          updated_at?: string | null        }

          viewed_at?: string | null        Relationships: []

        }      }

        Relationships: []      quotes: {

      }        Row: {

      services: {          id: string

        Row: {          quote_number: string

          active: boolean | null          status: 'draft' | 'sent' | 'viewed' | 'accepted' | 'rejected' | 'expired'

          base_price: number | null          client_name: string

          category: string          client_email: string

          created_at: string | null          client_phone: string | null

          description: string          client_company: string | null

          display_order: number | null          service_type: string | null

          estimated_duration: string | null          project_description: string | null

          features: Json | null          estimated_price: number

          icon: string | null          discount_percentage: number | null

          id: string          discount_amount: number | null

          image_url: string | null          total_amount: number

          is_featured: boolean | null          final_amount: number

          price_unit: string | null          tax_rate: number | null

          process_steps: Json | null          currency: string | null

          seo_description: string | null          valid_until: string | null

          seo_title: string | null          sent_at: string | null

          short_description: string | null          viewed_at: string | null

          slug: string          accepted_at: string | null

          subtitle: string | null          rejected_at: string | null

          title: string          notes: string | null

          updated_at: string | null          items: Json | null

        }          created_by: string | null

        Insert: {          created_at: string

          active?: boolean | null          updated_at: string

          base_price?: number | null        }

          category: string        Insert: {

          created_at?: string | null          id?: string

          description: string          quote_number: string

          display_order?: number | null          status?: 'draft' | 'sent' | 'viewed' | 'accepted' | 'rejected' | 'expired'

          estimated_duration?: string | null          client_name: string

          features?: Json | null          client_email: string

          icon?: string | null          client_phone?: string | null

          id?: string          client_company?: string | null

          image_url?: string | null          service_type?: string | null

          is_featured?: boolean | null          project_description?: string | null

          price_unit?: string | null          estimated_price: number

          process_steps?: Json | null          discount_percentage?: number | null

          seo_description?: string | null          discount_amount?: number | null

          seo_title?: string | null          total_amount: number

          short_description?: string | null          final_amount: number

          slug: string          tax_rate?: number | null

          subtitle?: string | null          currency?: string | null

          title: string          valid_until?: string | null

          updated_at?: string | null          sent_at?: string | null

        }          viewed_at?: string | null

        Update: {          accepted_at?: string | null

          active?: boolean | null          rejected_at?: string | null

          base_price?: number | null          notes?: string | null

          category?: string          items?: Json | null

          created_at?: string | null          created_by?: string | null

          description?: string          created_at?: string

          display_order?: number | null          updated_at?: string

          estimated_duration?: string | null        }

          features?: Json | null        Update: {

          icon?: string | null          id?: string

          id?: string          quote_number?: string

          image_url?: string | null          status?: 'draft' | 'sent' | 'viewed' | 'accepted' | 'rejected' | 'expired'

          is_featured?: boolean | null          client_name?: string

          price_unit?: string | null          client_email?: string

          process_steps?: Json | null          client_phone?: string | null

          seo_description?: string | null          client_company?: string | null

          seo_title?: string | null          service_type?: string | null

          short_description?: string | null          project_description?: string | null

          slug?: string          estimated_price?: number

          subtitle?: string | null          discount_percentage?: number | null

          title?: string          discount_amount?: number | null

          updated_at?: string | null          total_amount?: number

        }          final_amount?: number

        Relationships: []          tax_rate?: number | null

      }          currency?: string | null

      projects: {          valid_until?: string | null

        Row: {          sent_at?: string | null

          budget_range: string | null          viewed_at?: string | null

          category: string          accepted_at?: string | null

          challenge: string | null          rejected_at?: string | null

          client_name: string | null          notes?: string | null

          created_at: string | null          items?: Json | null

          description: string          created_by?: string | null

          display_order: number | null          created_at?: string

          duration_months: number | null          updated_at?: string

          end_date: string | null        }

          featured_image_url: string | null        Relationships: []

          id: string      }

          is_featured: boolean | null      contact_submissions: {

          project_url: string | null        Row: {

          published: boolean | null          id: string

          published_at: string | null          type: 'contact' | 'devis' | 'newsletter'

          seo_description: string | null          status: 'new' | 'contacted' | 'qualified' | 'converted' | 'closed'

          seo_title: string | null          priority: 'low' | 'normal' | 'high' | 'urgent'

          short_description: string | null          name: string

          slug: string          email: string

          solution: string | null          phone: string | null

          start_date: string | null          company: string | null

          title: string          subject: string | null

          updated_at: string | null          message: string | null

        }          form_type: string | null

        Insert: {          project_type: string | null

          budget_range?: string | null          budget_range: string | null

          category: string          timeline: string | null

          challenge?: string | null          source: string | null

          client_name?: string | null          referrer_url: string | null

          created_at?: string | null          utm_campaign: string | null

          description: string          utm_source: string | null

          display_order?: number | null          utm_medium: string | null

          duration_months?: number | null          assigned_to: string | null

          end_date?: string | null          created_at: string

          featured_image_url?: string | null          updated_at: string

          id?: string        }

          is_featured?: boolean | null        Insert: {

          project_url?: string | null          id?: string

          published?: boolean | null          type: 'contact' | 'devis' | 'newsletter'

          published_at?: string | null          status?: 'new' | 'contacted' | 'qualified' | 'converted' | 'closed'

          seo_description?: string | null          priority?: 'low' | 'normal' | 'high' | 'urgent'

          seo_title?: string | null          name: string

          short_description?: string | null          email: string

          slug: string          phone?: string | null

          solution?: string | null          company?: string | null

          start_date?: string | null          subject?: string | null

          title: string          message?: string | null

          updated_at?: string | null          form_type?: string | null

        }          project_type?: string | null

        Update: {          budget_range?: string | null

          budget_range?: string | null          timeline?: string | null

          category?: string          source?: string | null

          challenge?: string | null          referrer_url?: string | null

          client_name?: string | null          utm_campaign?: string | null

          created_at?: string | null          utm_source?: string | null

          description?: string          utm_medium?: string | null

          display_order?: number | null          assigned_to?: string | null

          duration_months?: number | null          created_at?: string

          end_date?: string | null          updated_at?: string

          featured_image_url?: string | null        }

          id?: string        Update: {

          is_featured?: boolean | null          id?: string

          project_url?: string | null          type?: 'contact' | 'devis' | 'newsletter'

          published?: boolean | null          status?: 'new' | 'contacted' | 'qualified' | 'converted' | 'closed'

          published_at?: string | null          priority?: 'low' | 'normal' | 'high' | 'urgent'

          seo_description?: string | null          name?: string

          seo_title?: string | null          email?: string

          short_description?: string | null          phone?: string | null

          slug?: string          company?: string | null

          solution?: string | null          subject?: string | null

          start_date?: string | null          message?: string | null

          title?: string          form_type?: string | null

          updated_at?: string | null          project_type?: string | null

        }          budget_range?: string | null

        Relationships: []          timeline?: string | null

      }          source?: string | null

      project_media: {          referrer_url?: string | null

        Row: {          utm_campaign?: string | null

          alt_text: string | null          utm_source?: string | null

          caption: string | null          utm_medium?: string | null

          created_at: string | null          assigned_to?: string | null

          display_order: number | null          created_at?: string

          id: string          updated_at?: string

          is_featured: boolean | null        }

          media_type: string        Relationships: []

          project_id: string | null      }

          url: string      services: {

        }        Row: {

        Insert: {          id: string

          alt_text?: string | null          slug: string

          caption?: string | null          title: string

          created_at?: string | null          description: string | null

          display_order?: number | null          category: string | null

          id?: string          icon: string | null

          is_featured?: boolean | null          base_price: number | null

          media_type: string          features: Json | null

          project_id?: string | null          is_featured: boolean | null

          url: string          active: boolean | null

        }          display_order: number | null

        Update: {          created_at: string

          alt_text?: string | null          updated_at: string

          caption?: string | null        }

          created_at?: string | null        Insert: {

          display_order?: number | null          id?: string

          id?: string          slug: string

          is_featured?: boolean | null          title: string

          media_type?: string          description?: string | null

          project_id?: string | null          category?: string | null

          url?: string          icon?: string | null

        }          base_price?: number | null

        Relationships: [          features?: Json | null

          {          is_featured?: boolean | null

            foreignKeyName: "project_media_project_id_fkey"          active?: boolean | null

            columns: ["project_id"]          display_order?: number | null

            isOneToOne: false          created_at?: string

            referencedRelation: "projects"          updated_at?: string

            referencedColumns: ["id"]        }

          },        Update: {

        ]          id?: string

      }          slug?: string

      contact_submissions: {          title?: string

        Row: {          description?: string | null

          assigned_to_admin_id: string | null          category?: string | null

          company: string | null          icon?: string | null

          created_at: string | null          base_price?: number | null

          email: string          features?: Json | null

          form_type: string | null          is_featured?: boolean | null

          id: string          active?: boolean | null

          message: string          display_order?: number | null

          metadata: Json | null          created_at?: string

          name: string          updated_at?: string

          phone: string | null        }

          priority: string | null        Relationships: []

          replied_at: string | null      }

          session_id: string | null      projects: {

          status: string | null        Row: {

          subject: string | null          id: string

          updated_at: string | null          slug: string

        }          title: string

        Insert: {          description: string | null

          assigned_to_admin_id?: string | null          category: string | null

          company?: string | null          client_name: string | null

          created_at?: string | null          project_url: string | null

          email: string          technologies: string[] | null

          form_type?: string | null          results: Json | null

          id?: string          is_featured: boolean | null

          message: string          published_at: string | null

          metadata?: Json | null          created_at: string

          name: string          updated_at: string

          phone?: string | null        }

          priority?: string | null        Insert: {

          replied_at?: string | null          id?: string

          session_id?: string | null          slug: string

          status?: string | null          title: string

          subject?: string | null          description?: string | null

          updated_at?: string | null          category?: string | null

        }          client_name?: string | null

        Update: {          project_url?: string | null

          assigned_to_admin_id?: string | null          technologies?: string[] | null

          company?: string | null          results?: Json | null

          created_at?: string | null          is_featured?: boolean | null

          email?: string          published_at?: string | null

          form_type?: string | null          created_at?: string

          id?: string          updated_at?: string

          message?: string        }

          metadata?: Json | null        Update: {

          name?: string          id?: string

          phone?: string | null          slug?: string

          priority?: string | null          title?: string

          replied_at?: string | null          description?: string | null

          session_id?: string | null          category?: string | null

          status?: string | null          client_name?: string | null

          subject?: string | null          project_url?: string | null

          updated_at?: string | null          technologies?: string[] | null

        }          results?: Json | null

        Relationships: []          is_featured?: boolean | null

      }          published_at?: string | null

      admin_profiles: {          created_at?: string

        Row: {          updated_at?: string

          avatar_url: string | null        }

          created_at: string | null        Relationships: []

          email: string      }

          full_name: string | null      project_media: {

          id: string        Row: {

          last_login: string | null          id: string

          login_count: number | null          project_id: string

          role: string | null          url: string

          updated_at: string | null          media_type: 'image' | 'video' | 'screenshot' | null

        }          alt_text: string | null

        Insert: {          display_order: number | null

          avatar_url?: string | null          created_at: string

          created_at?: string | null        }

          email: string        Insert: {

          full_name?: string | null          id?: string

          id: string          project_id: string

          last_login?: string | null          url: string

          login_count?: number | null          media_type?: 'image' | 'video' | 'screenshot' | null

          role?: string | null          alt_text?: string | null

          updated_at?: string | null          display_order?: number | null

        }          created_at?: string

        Update: {        }

          avatar_url?: string | null        Update: {

          created_at?: string | null          id?: string

          email?: string          project_id?: string

          full_name?: string | null          url?: string

          id?: string          media_type?: 'image' | 'video' | 'screenshot' | null

          last_login?: string | null          alt_text?: string | null

          login_count?: number | null          display_order?: number | null

          role?: string | null          created_at?: string

          updated_at?: string | null        }

        }        Relationships: [

        Relationships: []          {

      }            foreignKeyName: 'project_media_project_id_fkey'

      site_settings: {            columns: ['project_id']

        Row: {            referencedRelation: 'projects'

          category: string | null            referencedColumns: ['id']

          created_at: string | null          }

          description: string | null        ]

          key: string      }

          updated_at: string | null      site_settings: {

          updated_by_admin_id: string | null        Row: {

          value: Json          id: number

        }          settings: Json | null

        Insert: {          updated_at: string

          category?: string | null        }

          created_at?: string | null        Insert: {

          description?: string | null          id?: number

          key: string          settings?: Json | null

          updated_at?: string | null          updated_at?: string

          updated_by_admin_id?: string | null        }

          value: Json        Update: {

        }          id?: number

        Update: {          settings?: Json | null

          category?: string | null          updated_at?: string

          created_at?: string | null        }

          description?: string | null        Relationships: []

          key?: string      }

          updated_at?: string | null      visitor_sessions: {

          updated_by_admin_id?: string | null        Row: {

          value?: Json          id: string

        }          session_id: string

        Relationships: []          ip_address: string | null

      }          user_agent: string | null

    }          referrer: string | null

    Views: {          landing_page: string | null

      [_ in never]: never          utm_source: string | null

    }          utm_medium: string | null

    Functions: {          utm_campaign: string | null

      [_ in never]: never          country: string | null

    }          city: string | null

    Enums: {          device_type: string | null

      [_ in never]: never          browser: string | null

    }          converted: boolean | null

    CompositeTypes: {          first_seen: string

      [_ in never]: never          last_seen: string

    }        }

  }        Insert: {

}          id?: string

          session_id: string

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">          ip_address?: string | null

          user_agent?: string | null

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]          referrer?: string | null

          landing_page?: string | null

export type Tables<          utm_source?: string | null

  DefaultSchemaTableNameOrOptions extends          utm_medium?: string | null

    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])          utm_campaign?: string | null

    | { schema: keyof DatabaseWithoutInternals },          country?: string | null

  TableName extends DefaultSchemaTableNameOrOptions extends {          city?: string | null

    schema: keyof DatabaseWithoutInternals          device_type?: string | null

  }          browser?: string | null

    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &          converted?: boolean | null

        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])          first_seen?: string

    : never = never,          last_seen?: string

> = DefaultSchemaTableNameOrOptions extends {        }

  schema: keyof DatabaseWithoutInternals        Update: {

}          id?: string

  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &          session_id?: string

      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {          ip_address?: string | null

      Row: infer R          user_agent?: string | null

    }          referrer?: string | null

    ? R          landing_page?: string | null

    : never          utm_source?: string | null

  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &          utm_medium?: string | null

        DefaultSchema["Views"])          utm_campaign?: string | null

    ? (DefaultSchema["Tables"] &          country?: string | null

        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {          city?: string | null

        Row: infer R          device_type?: string | null

      }          browser?: string | null

      ? R          converted?: boolean | null

      : never          first_seen?: string

    : never          last_seen?: string

        }

export type TablesInsert<        Relationships: []

  DefaultSchemaTableNameOrOptions extends      }

    | keyof DefaultSchema["Tables"]      page_views: {

    | { schema: keyof DatabaseWithoutInternals },        Row: {

  TableName extends DefaultSchemaTableNameOrOptions extends {          id: string

    schema: keyof DatabaseWithoutInternals          session_id: string

  }          page_path: string

    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]          page_title: string | null

    : never = never,          viewed_at: string

> = DefaultSchemaTableNameOrOptions extends {        }

  schema: keyof DatabaseWithoutInternals        Insert: {

}          id?: string

  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {          session_id: string

      Insert: infer I          page_path: string

    }          page_title?: string | null

    ? I          viewed_at?: string

    : never        }

  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]        Update: {

    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {          id?: string

        Insert: infer I          session_id?: string

      }          page_path?: string

      ? I          page_title?: string | null

      : never          viewed_at?: string

    : never        }

        Relationships: []

export type TablesUpdate<      }

  DefaultSchemaTableNameOrOptions extends      visitor_events: {

    | keyof DefaultSchema["Tables"]        Row: {

    | { schema: keyof DatabaseWithoutInternals },          id: string

  TableName extends DefaultSchemaTableNameOrOptions extends {          session_id: string

    schema: keyof DatabaseWithoutInternals          event_type: string

  }          event_data: Json | null

    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]          created_at: string

    : never = never,        }

> = DefaultSchemaTableNameOrOptions extends {        Insert: {

  schema: keyof DatabaseWithoutInternals          id?: string

}          session_id: string

  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {          event_type: string

      Update: infer U          event_data?: Json | null

    }          created_at?: string

    ? U        }

    : never        Update: {

  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]          id?: string

    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {          session_id?: string

        Update: infer U          event_type?: string

      }          event_data?: Json | null

      ? U          created_at?: string

      : never        }

    : never        Relationships: []

      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
