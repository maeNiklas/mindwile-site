export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      apollo_companies: {
        Row: {
          city: string | null
          country: string | null
          domain: string
          employees: number | null
          found: boolean
          industry: string | null
          linkedin_url: string | null
          looked_up_at: string
          name: string | null
        }
        Insert: {
          city?: string | null
          country?: string | null
          domain: string
          employees?: number | null
          found?: boolean
          industry?: string | null
          linkedin_url?: string | null
          looked_up_at?: string
          name?: string | null
        }
        Update: {
          city?: string | null
          country?: string | null
          domain?: string
          employees?: number | null
          found?: boolean
          industry?: string | null
          linkedin_url?: string | null
          looked_up_at?: string
          name?: string | null
        }
        Relationships: []
      }
      clay_course_settings: {
        Row: {
          featured_slot: number
          id: boolean
        }
        Insert: {
          featured_slot?: number
          id?: boolean
        }
        Update: {
          featured_slot?: number
          id?: boolean
        }
        Relationships: []
      }
      clay_courses: {
        Row: {
          description: string
          image_path: string
          link: string
          slot: number
          text_left: string
          text_right: string
          title: string
          updated_at: string
        }
        Insert: {
          description?: string
          image_path?: string
          link?: string
          slot: number
          text_left?: string
          text_right?: string
          title?: string
          updated_at?: string
        }
        Update: {
          description?: string
          image_path?: string
          link?: string
          slot?: number
          text_left?: string
          text_right?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      form_submissions: {
        Row: {
          company: string | null
          created_at: string
          delivered_to_hubspot: boolean
          email: string | null
          error: string | null
          first_name: string | null
          form: string
          id: string
          job_title: string | null
          last_name: string | null
          locale: string | null
          message: string | null
          page_path: string | null
          phone: string | null
        }
        Insert: {
          company?: string | null
          created_at?: string
          delivered_to_hubspot?: boolean
          email?: string | null
          error?: string | null
          first_name?: string | null
          form: string
          id?: string
          job_title?: string | null
          last_name?: string | null
          locale?: string | null
          message?: string | null
          page_path?: string | null
          phone?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string
          delivered_to_hubspot?: boolean
          email?: string | null
          error?: string | null
          first_name?: string | null
          form?: string
          id?: string
          job_title?: string | null
          last_name?: string | null
          locale?: string | null
          message?: string | null
          page_path?: string | null
          phone?: string | null
        }
        Relationships: []
      }
      ip_lookups: {
        Row: {
          city: string | null
          country: string | null
          domain: string | null
          ip: string
          isp: string | null
          looked_up_at: string
          org: string | null
        }
        Insert: {
          city?: string | null
          country?: string | null
          domain?: string | null
          ip: string
          isp?: string | null
          looked_up_at?: string
          org?: string | null
        }
        Update: {
          city?: string | null
          country?: string | null
          domain?: string | null
          ip?: string
          isp?: string | null
          looked_up_at?: string
          org?: string | null
        }
        Relationships: []
      }
      live_registrations: {
        Row: {
          all_sessions: boolean
          company: string | null
          created_at: string
          email: string
          first_name: string | null
          id: string
          last_name: string | null
          session_iso: string
          session_title: string
        }
        Insert: {
          all_sessions?: boolean
          company?: string | null
          created_at?: string
          email: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          session_iso: string
          session_title: string
        }
        Update: {
          all_sessions?: boolean
          company?: string | null
          created_at?: string
          email?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          session_iso?: string
          session_title?: string
        }
        Relationships: []
      }
      personal_links: {
        Row: {
          company: string | null
          created_at: string
          destination: string
          email: string | null
          enabled: boolean
          id: string
          last_redirect_at: string | null
          person_name: string
          redirect_count: number
          token: string
        }
        Insert: {
          company?: string | null
          created_at?: string
          destination: string
          email?: string | null
          enabled?: boolean
          id?: string
          last_redirect_at?: string | null
          person_name: string
          redirect_count?: number
          token?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          destination?: string
          email?: string | null
          enabled?: boolean
          id?: string
          last_redirect_at?: string | null
          person_name?: string
          redirect_count?: number
          token?: string
        }
        Relationships: []
      }
      playbook_leads: {
        Row: {
          company: string | null
          created_at: string
          email: string
          first_name: string
          id: string
        }
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          first_name: string
          id?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          first_name?: string
          id?: string
        }
        Relationships: []
      }
      posts: {
        Row: {
          body: string[]
          body_en: string[]
          created_at: string
          date: string
          date_en: string | null
          excerpt: string
          excerpt_en: string | null
          external_url: string | null
          id: string
          image: string
          published: boolean
          slug: string
          tag: string
          tag_en: string | null
          title: string
          title_en: string | null
          updated_at: string
        }
        Insert: {
          body?: string[]
          body_en?: string[]
          created_at?: string
          date: string
          date_en?: string | null
          excerpt: string
          excerpt_en?: string | null
          external_url?: string | null
          id?: string
          image: string
          published?: boolean
          slug: string
          tag: string
          tag_en?: string | null
          title: string
          title_en?: string | null
          updated_at?: string
        }
        Update: {
          body?: string[]
          body_en?: string[]
          created_at?: string
          date?: string
          date_en?: string | null
          excerpt?: string
          excerpt_en?: string | null
          external_url?: string | null
          id?: string
          image?: string
          published?: boolean
          slug?: string
          tag?: string
          tag_en?: string | null
          title?: string
          title_en?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      replay_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          notified_at: string | null
          session_iso: string
          session_title: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          notified_at?: string | null
          session_iso: string
          session_title: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          notified_at?: string | null
          session_iso?: string
          session_title?: string
        }
        Relationships: []
      }
      shared_files: {
        Row: {
          content_type: string | null
          created_at: string
          created_by: string | null
          download_count: number
          id: string
          last_downloaded_at: string | null
          name: string
          size_bytes: number
          storage_path: string
          token: string
        }
        Insert: {
          content_type?: string | null
          created_at?: string
          created_by?: string | null
          download_count?: number
          id?: string
          last_downloaded_at?: string | null
          name: string
          size_bytes?: number
          storage_path: string
          token?: string
        }
        Update: {
          content_type?: string | null
          created_at?: string
          created_by?: string | null
          download_count?: number
          id?: string
          last_downloaded_at?: string | null
          name?: string
          size_bytes?: number
          storage_path?: string
          token?: string
        }
        Relationships: []
      }
      site_banner: {
        Row: {
          enabled: boolean
          id: boolean
          link: string
          text: string
          updated_at: string
        }
        Insert: {
          enabled?: boolean
          id?: boolean
          link?: string
          text?: string
          updated_at?: string
        }
        Update: {
          enabled?: boolean
          id?: boolean
          link?: string
          text?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      visitor_events: {
        Row: {
          created_at: string
          email: string | null
          event_type: string
          id: string
          ip: string | null
          label: string | null
          language: string | null
          metadata: Json
          path: string | null
          personal_link_id: string | null
          referrer: string | null
          screen: string | null
          session_id: string
          user_agent: string | null
          visitor_id: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          event_type: string
          id?: string
          ip?: string | null
          label?: string | null
          language?: string | null
          metadata?: Json
          path?: string | null
          personal_link_id?: string | null
          referrer?: string | null
          screen?: string | null
          session_id: string
          user_agent?: string | null
          visitor_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          event_type?: string
          id?: string
          ip?: string | null
          label?: string | null
          language?: string | null
          metadata?: Json
          path?: string | null
          personal_link_id?: string | null
          referrer?: string | null
          screen?: string | null
          session_id?: string
          user_agent?: string | null
          visitor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "visitor_events_personal_link_id_fkey"
            columns: ["personal_link_id"]
            isOneToOne: false
            referencedRelation: "personal_links"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      record_personal_link_redirect: {
        Args: { link_id: string }
        Returns: undefined
      }
      short_link_token: { Args: never; Returns: string }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
