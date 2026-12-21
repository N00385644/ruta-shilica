import { createClient, type SupabaseClient } from '@supabase/supabase-js'

import { env } from '@/lib/env'

/**
 * Cliente público de Supabase.
 *
 * Solo se construye cuando existen credenciales y `VITE_USE_SUPABASE=true`.
 * La clave usada es la `anon`: cualquier permiso real lo decide RLS en el
 * servidor. La `service_role` no se referencia nunca desde `src/`.
 */
let client: SupabaseClient | null = null

export function getSupabaseClient(): SupabaseClient | null {
  if (!env.useSupabase) return null

  client ??= createClient(env.supabaseUrl, env.supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      flowType: 'pkce',
    },
  })

  return client
}
