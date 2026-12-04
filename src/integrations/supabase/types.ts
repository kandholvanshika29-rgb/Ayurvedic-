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
      appointments: {
        Row: {
          appointment_date: string
          created_at: string
          doctor_name: string
          id: string
          mode: string
          notes: string | null
          specialization: string | null
          status: string
          user_id: string
        }
        Insert: {
          appointment_date: string
          created_at?: string
          doctor_name: string
          id?: string
          mode?: string
          notes?: string | null
          specialization?: string | null
          status?: string
          user_id: string
        }
        Update: {
          appointment_date?: string
          created_at?: string
          doctor_name?: string
          id?: string
          mode?: string
          notes?: string | null
          specialization?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      doctor_sessions: {
        Row: {
          created_at: string
          doctor_name: string
          duration_minutes: number | null
          id: string
          meeting_url: string | null
          session_date: string
          specialization: string | null
          status: string
          summary: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          doctor_name: string
          duration_minutes?: number | null
          id?: string
          meeting_url?: string | null
          session_date: string
          specialization?: string | null
          status?: string
          summary?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          doctor_name?: string
          duration_minutes?: number | null
          id?: string
          meeting_url?: string | null
          session_date?: string
          specialization?: string | null
          status?: string
          summary?: string | null
          user_id?: string
        }
        Relationships: []
      }
      meal_plans: {
        Row: {
          ayurvedic_notes: string | null
          created_at: string
          created_by: string | null
          foods_to_avoid: string[]
          id: string
          meal_type: string
          recommended_foods: string[]
          user_id: string
        }
        Insert: {
          ayurvedic_notes?: string | null
          created_at?: string
          created_by?: string | null
          foods_to_avoid?: string[]
          id?: string
          meal_type: string
          recommended_foods?: string[]
          user_id: string
        }
        Update: {
          ayurvedic_notes?: string | null
          created_at?: string
          created_by?: string | null
          foods_to_avoid?: string[]
          id?: string
          meal_type?: string
          recommended_foods?: string[]
          user_id?: string
        }
        Relationships: []
      }
      medications: {
        Row: {
          completed_today: boolean
          created_at: string
          dosage: string | null
          end_date: string | null
          id: string
          meal_instruction: string | null
          name: string
          reminder_enabled: boolean
          start_date: string
          timing: string | null
          user_id: string
        }
        Insert: {
          completed_today?: boolean
          created_at?: string
          dosage?: string | null
          end_date?: string | null
          id?: string
          meal_instruction?: string | null
          name: string
          reminder_enabled?: boolean
          start_date?: string
          timing?: string | null
          user_id: string
        }
        Update: {
          completed_today?: boolean
          created_at?: string
          dosage?: string | null
          end_date?: string | null
          id?: string
          meal_instruction?: string | null
          name?: string
          reminder_enabled?: boolean
          start_date?: string
          timing?: string | null
          user_id?: string
        }
        Relationships: []
      }
      prescriptions: {
        Row: {
          created_at: string
          diagnosis: string | null
          doctor_name: string
          id: string
          medicines: Json
          notes: string | null
          pdf_url: string | null
          prescription_date: string
          specialization: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          diagnosis?: string | null
          doctor_name: string
          id?: string
          medicines?: Json
          notes?: string | null
          pdf_url?: string | null
          prescription_date?: string
          specialization?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          diagnosis?: string | null
          doctor_name?: string
          id?: string
          medicines?: Json
          notes?: string | null
          pdf_url?: string | null
          prescription_date?: string
          specialization?: string | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          date_of_birth: string | null
          full_name: string | null
          gender: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          date_of_birth?: string | null
          full_name?: string | null
          gender?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          date_of_birth?: string | null
          full_name?: string | null
          gender?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
