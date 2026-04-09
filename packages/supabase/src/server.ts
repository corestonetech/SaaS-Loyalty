import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

const supabaseUrl = process.env.SUPABASE_URL ?? "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

/**
 * Cliente de Supabase para el servidor (API / Edge Functions).
 * Usa la service role key — NUNCA exponerla en el frontend.
 * Bypasea RLS: úsalo solo para operaciones privilegiadas del sistema.
 */
export const supabaseServer = createClient<Database>(supabaseUrl, supabaseServiceKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

/**
 * Verifica y decodifica un JWT de Supabase Auth.
 * Devuelve el usuario si el token es válido, null si no.
 */
export async function verifySupabaseToken(token: string) {
  const { data, error } = await supabaseServer.auth.getUser(token);
  if (error || !data.user) return null;
  return data.user;
}
