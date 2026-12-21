declare const Deno: {
  env: { get(name: string): string | undefined }
  serve(handler: (request: Request) => Response | Promise<Response>): void
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  })
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function normalizeText(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') return null
  const normalized = value.trim()
  return normalized.length <= maxLength ? normalized : null
}

async function hashAddress(address: string, salt: string): Promise<string> {
  const bytes = new TextEncoder().encode(`${salt}:${address}`)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

Deno.serve(async (request: Request) => {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS })
  }
  if (request.method !== 'POST') return jsonResponse({ error: 'Método no permitido.' }, 405)

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  const rateLimitSalt = Deno.env.get('COPLERO_RATE_LIMIT_SALT')
  if (!supabaseUrl || !serviceRoleKey || !rateLimitSalt) {
    return jsonResponse({ error: 'El servicio de envíos no está configurado.' }, 503)
  }

  const rawBody = await request.text()
  let payload: unknown
  try {
    payload = JSON.parse(rawBody)
  } catch (error) {
    if (error instanceof SyntaxError) return jsonResponse({ error: 'El envío no es válido.' }, 400)
    throw error
  }

  if (!isRecord(payload)) return jsonResponse({ error: 'El envío no es válido.' }, 400)
  const trap = normalizeText(payload.website, 200)
  if (trap) return jsonResponse({ status: 'pending' }, 202)

  const text = normalizeText(payload.text, 400)
  const rawAuthorName = payload.authorName
  const normalizedAuthorName =
    rawAuthorName === undefined || rawAuthorName === null ? null : normalizeText(rawAuthorName, 32)
  if (
    !text ||
    text.length < 10 ||
    (rawAuthorName !== undefined && rawAuthorName !== null && normalizedAuthorName === null)
  ) {
    return jsonResponse({ error: 'Revisa el texto y el seudónimo.' }, 400)
  }
  const authorName = normalizedAuthorName || null

  const forwarded = request.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim()
  const address =
    request.headers.get('cf-connecting-ip')?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    forwarded
  if (!address) return jsonResponse({ error: 'No se pudo validar el envío.' }, 503)

  const addressHash = await hashAddress(address, rateLimitSalt)
  const apiUrl = supabaseUrl.replace(/\/+$/u, '')
  const serverHeaders = {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    'Content-Type': 'application/json',
  }
  const limitResponse = await fetch(`${apiUrl}/rest/v1/rpc/consume_copla_rate_limit`, {
    method: 'POST',
    headers: serverHeaders,
    body: JSON.stringify({
      p_address_hash: addressHash,
      p_limit: 3,
      p_window_seconds: 3600,
    }),
  })

  if (!limitResponse.ok) return jsonResponse({ error: 'No se pudo validar el envío.' }, 503)
  const allowed = await limitResponse.json()
  if (allowed !== true) {
    return jsonResponse({ error: 'Alcanzaste el límite de envíos.' }, 429)
  }

  const insertResponse = await fetch(`${apiUrl}/rest/v1/coplas`, {
    method: 'POST',
    headers: { ...serverHeaders, Prefer: 'return=minimal' },
    body: JSON.stringify({ body: text, author_name: authorName }),
  })

  if (!insertResponse.ok) return jsonResponse({ error: 'No se pudo guardar la copla.' }, 500)
  return jsonResponse({ status: 'pending' }, 202)
})
