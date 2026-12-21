import { z } from 'zod'

import {
  BUSINESSES,
  CATEGORIES,
  CURATED_ROUTES,
  DEMO_NOTICE,
  DISTRICTS,
  FAQ,
  FESTIVITIES,
  PLACES,
} from '@/data/demo-content'
import { env } from '@/lib/env'
import { getSupabaseClient } from '@/lib/supabase/client'
import type {
  AccessStatus,
  Business,
  Category,
  CuratedRoute,
  Difficulty,
  District,
  FaqEntry,
  Festivity,
  Place,
  PublicationStatus,
  VerificationStatus,
} from '@/lib/types'

/**
 * Repositorio de contenido.
 *
 * Contrato único para la interfaz. En modo demo devuelve la semilla local
 * marcada como no verificada. Con Supabase solo lee filas publicadas; el
 * filtrado fino lo impone RLS en el servidor, no este archivo.
 *
 * Pendiente documentado: las coordenadas (`geography`) requieren una RPC
 * que las devuelva como GeoJSON para poder mostrarse. Hasta entonces el
 * adaptador remoto las deja en `null`; nunca se aproximan.
 */

export interface PlaceFilters {
  readonly query?: string
  readonly categorySlug?: string
  readonly districtSlug?: string
}

export interface ContentRepository {
  readonly kind: 'demo' | 'supabase'
  readonly notice: string
  listPlaces(filters?: PlaceFilters): Promise<Place[]>
  getPlace(slug: string): Promise<Place | null>
  listRoutes(): Promise<CuratedRoute[]>
  listFestivities(): Promise<Festivity[]>
  listBusinesses(): Promise<Business[]>
  listFaq(): Promise<FaqEntry[]>
  listCategories(): Promise<Category[]>
  listDistricts(): Promise<District[]>
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
}

export function filterPlaces(places: readonly Place[], filters: PlaceFilters = {}): Place[] {
  const query = filters.query ? normalize(filters.query.trim()) : ''

  return places.filter((place) => {
    if (filters.categorySlug && place.categorySlug !== filters.categorySlug) return false
    if (filters.districtSlug && place.districtSlug !== filters.districtSlug) return false
    if (!query) return true

    const haystack = normalize(`${place.title} ${place.summary} ${place.tags.join(' ')}`)
    return haystack.includes(query)
  })
}

const demoRepository: ContentRepository = {
  kind: 'demo',
  notice: DEMO_NOTICE,
  async listPlaces(filters) {
    return filterPlaces(PLACES, filters)
  },
  async getPlace(slug) {
    return PLACES.find((place) => place.slug === slug) ?? null
  },
  async listRoutes() {
    return [...CURATED_ROUTES]
  },
  async listFestivities() {
    return [...FESTIVITIES]
  },
  async listBusinesses() {
    return [...BUSINESSES]
  },
  async listFaq() {
    return [...FAQ]
  },
  async listCategories() {
    return [...CATEGORIES]
  },
  async listDistricts() {
    return [...DISTRICTS]
  },
}

/* ------------------------------------------------------------------ */
/* Adaptador Supabase                                                  */
/* ------------------------------------------------------------------ */

const verificationSchema = z.enum(['draft', 'pending_review', 'verified', 'rejected'])
const publicationSchema = z.enum(['draft', 'published', 'archived'])
const accessSchema = z.enum(['open', 'restricted', 'unknown'])
const difficultySchema = z.enum(['easy', 'moderate', 'difficult'])

const placeRowSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  body: z.string().nullable(),
  verification_status: verificationSchema,
  publication_status: publicationSchema,
  reviewed_at: z.string().nullable(),
  source_url: z.string().nullable(),
  access_status: accessSchema,
  difficulty: difficultySchema.nullable(),
  hours: z.string().nullable(),
  contact: z.string().nullable(),
  cost: z.string().nullable(),
  risks: z.string().nullable(),
  districts: z.object({ slug: z.string() }).nullable(),
  categories: z.object({ slug: z.string() }).nullable(),
})

type PlaceRow = z.infer<typeof placeRowSchema>

function firstParagraph(body: string | null): string {
  if (!body) return ''
  const [first] = body.split(/\n{2,}/)
  return (first ?? '').trim()
}

function mapPlaceRow(row: PlaceRow): Place {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: firstParagraph(row.body),
    body: row.body ?? '',
    districtSlug: row.districts?.slug ?? null,
    categorySlug: row.categories?.slug ?? 'patrimonio',
    verificationStatus: row.verification_status as VerificationStatus,
    publicationStatus: row.publication_status as PublicationStatus,
    reviewedAt: row.reviewed_at,
    sourceUrl: row.source_url ?? '',
    accessStatus: row.access_status as AccessStatus,
    difficulty: row.difficulty as Difficulty | null,
    hours: row.hours,
    contact: row.contact,
    cost: row.cost,
    risks: row.risks,
    coordinates: null,
    media: [],
    tags: [],
  }
}

const festivityRowSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string().nullable(),
  theme_id: z.string().nullable(),
  priority: z.enum(['low', 'normal', 'high', 'exclusive']),
  starts_at: z.string().nullable(),
  ends_at: z.string().nullable(),
  program_url: z.string().nullable(),
  verification_status: verificationSchema,
})

const businessRowSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  status: z.enum(['pending', 'active', 'suspended', 'closed']),
  address: z.string().nullable(),
  hours: z.string().nullable(),
  phone: z.string().nullable(),
  verification_status: verificationSchema,
  categories: z.object({ slug: z.string() }).nullable(),
})

function requireClient() {
  const client = getSupabaseClient()
  if (!client) throw new Error('Supabase no está configurado.')
  return client
}

const supabaseRepository: ContentRepository = {
  kind: 'supabase',
  notice: 'Contenido publicado y verificado por el equipo de Ruta Shilica.',
  async listPlaces(filters) {
    let query = requireClient()
      .from('places')
      .select(
        'id, slug, title, body, verification_status, publication_status, reviewed_at, source_url, access_status, difficulty, hours, contact, cost, risks, districts(slug), categories(slug)',
      )
      .eq('publication_status', 'published')
      .eq('verification_status', 'verified')
      .order('title')

    if (filters?.categorySlug) query = query.eq('categories.slug', filters.categorySlug)
    if (filters?.districtSlug) query = query.eq('districts.slug', filters.districtSlug)

    const { data, error } = await query
    if (error) throw new Error(`No se pudo cargar el contenido: ${error.message}`)

    const rows = z.array(placeRowSchema).safeParse(data ?? [])
    if (!rows.success) throw new Error('El contenido recibido no tiene el formato esperado.')

    return filterPlaces(rows.data.map(mapPlaceRow), filters)
  },
  async getPlace(slug) {
    const { data, error } = await requireClient()
      .from('places')
      .select(
        'id, slug, title, body, verification_status, publication_status, reviewed_at, source_url, access_status, difficulty, hours, contact, cost, risks, districts(slug), categories(slug)',
      )
      .eq('slug', slug)
      .eq('publication_status', 'published')
      .eq('verification_status', 'verified')
      .maybeSingle()

    if (error) throw new Error(`No se pudo cargar la ficha: ${error.message}`)
    if (!data) return null

    const row = placeRowSchema.safeParse(data)
    if (!row.success) throw new Error('La ficha recibida no tiene el formato esperado.')

    return mapPlaceRow(row.data)
  },
  async listRoutes() {
    return []
  },
  async listFestivities() {
    const { data, error } = await requireClient()
      .from('festivities')
      .select(
        'slug, title, description, theme_id, priority, starts_at, ends_at, program_url, verification_status',
      )
      .eq('publication_status', 'published')
      .order('starts_at')

    if (error) throw new Error(`No se pudieron cargar las festividades: ${error.message}`)

    const rows = z.array(festivityRowSchema).safeParse(data ?? [])
    if (!rows.success) throw new Error('Las festividades recibidas no tienen el formato esperado.')

    return rows.data.map<Festivity>((row, index) => ({
      id: `fest-${index}`,
      slug: row.slug,
      title: row.title,
      themeId: (row.theme_id ?? 'clasico') as Festivity['themeId'],
      priority: row.priority,
      startsAt: row.starts_at,
      endsAt: row.ends_at,
      description: row.description ?? '',
      dateNote: 'Calendario publicado por la organización.',
      programUrl: row.program_url,
      verified: row.verification_status === 'verified',
    }))
  },
  async listBusinesses() {
    const { data, error } = await requireClient()
      .from('businesses')
      .select(
        'id, slug, name, description, status, address, hours, phone, verification_status, categories(slug)',
      )
      .eq('status', 'active')
      .eq('verification_status', 'verified')
      .order('name')

    if (error) throw new Error(`No se pudo cargar el directorio: ${error.message}`)

    const rows = z.array(businessRowSchema).safeParse(data ?? [])
    if (!rows.success) throw new Error('El directorio recibido no tiene el formato esperado.')

    return rows.data.map<Business>((row) => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      description: row.description ?? '',
      categorySlug: row.categories?.slug ?? 'comercio',
      status: row.status,
      address: row.address,
      hours: row.hours,
      phone: row.phone,
      verified: row.verification_status === 'verified',
    }))
  },
  async listFaq() {
    return []
  },
  async listCategories() {
    const { data, error } = await requireClient()
      .from('categories')
      .select('slug, name, icon')
      .order('name')

    if (error) throw new Error(`No se pudieron cargar las categorías: ${error.message}`)
    return z.array(z.object({ slug: z.string(), name: z.string(), icon: z.string() })).parse(data ?? [])
  },
  async listDistricts() {
    const { data, error } = await requireClient()
      .from('districts')
      .select('slug, name')
      .order('name')

    if (error) throw new Error(`No se pudieron cargar los distritos: ${error.message}`)
    return z.array(z.object({ slug: z.string(), name: z.string() })).parse(data ?? [])
  },
}

export const content: ContentRepository = env.useSupabase ? supabaseRepository : demoRepository
