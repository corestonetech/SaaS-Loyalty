/**
 * Tipos generados de la base de datos Supabase.
 * Cuando el proyecto madure, reemplaza con:
 *   npx supabase gen types typescript --project-id <ref> > packages/supabase/src/types.ts
 */

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      store: {
        Row: {
          id: string;
          name: string;
          slug: string;
          email: string;
          phone: string | null;
          logo_url: string | null;
          stripe_customer_id: string | null;
          subscription_status: "TRIALING" | "ACTIVE" | "PAST_DUE" | "CANCELLED";
          is_active: boolean;
          auth_user_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["store"]["Row"], "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["store"]["Insert"]>;
      };
      customer: {
        Row: {
          id: string;
          name: string;
          phone: string;
          email: string | null;
          auth_user_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["customer"]["Row"], "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["customer"]["Insert"]>;
      };
      store_customer: {
        Row: {
          id: string;
          store_id: string;
          customer_id: string;
          points: number;
          total_earned: number;
          total_redeemed: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["store_customer"]["Row"], "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["store_customer"]["Insert"]>;
      };
      transaction: {
        Row: {
          id: string;
          store_id: string;
          customer_id: string;
          amount: number;
          points_earned: number;
          status: "PENDING" | "COMPLETED" | "CANCELLED";
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["transaction"]["Row"], "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["transaction"]["Insert"]>;
      };
      redemption: {
        Row: {
          id: string;
          store_id: string;
          customer_id: string;
          points_used: number;
          reward_description: string;
          status: "PENDING" | "COMPLETED" | "CANCELLED";
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["redemption"]["Row"], "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["redemption"]["Insert"]>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      SubscriptionStatus: "TRIALING" | "ACTIVE" | "PAST_DUE" | "CANCELLED";
      TransactionStatus: "PENDING" | "COMPLETED" | "CANCELLED";
      RedemptionStatus: "PENDING" | "COMPLETED" | "CANCELLED";
    };
  };
}
