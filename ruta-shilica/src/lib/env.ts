/**
 * Configuración de entorno.
 *
 * Regla de seguridad: en el frontend solo entran claves públicas (`VITE_*`).
 * La `service_role`, la clave de Gemini y los secretos de pago viven
 * exclusivamente en el servidor (Supabase Edge Functions o el proveedor
 * de hosting) y nunca se referencian aquí.
 */

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL ?? '').trim()
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim()
const wantsSupabase = import.meta.env.VITE_USE_SUPABASE === 'true'

const hasSupabaseCredentials = supabaseUrl.length > 0 && supabaseAnonKey.length > 0

export const env = {
  supabaseUrl,
  supabaseAnonKey,
  /** Backend real solo si se pidió explícitamente y hay credenciales. */
  useSupabase: wantsSupabase && hasSupabaseCredentials,
  /** Sin backend, la app funciona con la semilla local marcada como DEMO. */
  demoMode: !(wantsSupabase && hasSupabaseCredentials),
} as const
