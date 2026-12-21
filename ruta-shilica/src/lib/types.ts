/**
 * Modelo de contenido del cliente.
 * Refleja (en versión cliente) las tablas de `supabase/migrations`.
 * Todo contenido turístico lleva estado de verificación explícito: nada
 * se publica sin fuente, fecha de revisión y coordenadas verificadas.
 */

export type VerificationStatus = 'draft' | 'pending_review' | 'verified' | 'rejected'
export type PublicationStatus = 'draft' | 'published' | 'archived'
export type AccessStatus = 'open' | 'restricted' | 'unknown'
export type Difficulty = 'easy' | 'moderate' | 'difficult'
export type RouteMode = 'foot' | 'bike' | 'car' | 'motor'

export interface District {
  readonly slug: string
  readonly name: string
}

export interface Category {
  readonly slug: string
  readonly name: string
  /** Nombre del icono de Lucide usado en la interfaz. */
  readonly icon: string
}

export interface MediaCredit {
  readonly id: string
  readonly author: string
  readonly license: string
  readonly licenseUrl: string
  readonly sourceUrl: string
  readonly alt: string
}

export interface Place {
  readonly id: string
  readonly slug: string
  readonly title: string
  readonly summary: string
  readonly body: string
  /** `null` cuando el distrito aún no está confirmado en campo. */
  readonly districtSlug: string | null
  readonly categorySlug: string
  readonly verificationStatus: VerificationStatus
  readonly publicationStatus: PublicationStatus
  readonly reviewedAt: string | null
  readonly sourceUrl: string
  readonly accessStatus: AccessStatus
  readonly difficulty: Difficulty | null
  readonly hours: string | null
  readonly contact: string | null
  readonly cost: string | null
  readonly risks: string | null
  /** `null` hasta que un equipo de campo confirme las coordenadas. */
  readonly coordinates: { readonly lat: number; readonly lng: number } | null
  readonly media: readonly MediaCredit[]
  readonly tags: readonly string[]
}

export interface CuratedRoute {
  readonly id: string
  readonly slug: string
  readonly title: string
  readonly mode: RouteMode
  readonly summary: string
  /** Qué falta para poder ofrecer navegación automática. */
  readonly validation: string
  readonly placeSlugs: readonly string[]
  readonly verifiedAt: string | null
}

export type SeasonThemeId =
  | 'clasico'
  | 'carnaval'
  | 'semana-santa'
  | 'virgen-del-carmen'
  | 'corpus-christi'
  | 'fiestas-patrias'
  | 'navidad'

export type SeasonPriority = 'low' | 'normal' | 'high' | 'exclusive'

export interface Festivity {
  readonly id: string
  readonly slug: string
  readonly title: string
  readonly themeId: SeasonThemeId
  readonly priority: SeasonPriority
  /** ISO 8601. `null` = fecha pendiente del calendario oficial. */
  readonly startsAt: string | null
  readonly endsAt: string | null
  readonly description: string
  readonly dateNote: string
  readonly programUrl: string | null
  readonly verified: boolean
}

export interface Business {
  readonly id: string
  readonly slug: string
  readonly name: string
  readonly description: string
  readonly categorySlug: string
  readonly status: 'pending' | 'active' | 'suspended' | 'closed'
  readonly address: string | null
  readonly hours: string | null
  readonly phone: string | null
  readonly verified: boolean
}

export interface FaqEntry {
  readonly id: string
  readonly question: string
  readonly answer: string
  readonly sourceUrl: string | null
  readonly verified: boolean
}

export interface SeasonalTheme {
  readonly id: SeasonThemeId
  readonly label: string
  readonly description: string
  readonly motion: string
}

export interface OrderDraft {
  readonly id: string
  readonly items: readonly { readonly title: string; readonly quantity: number }[]
  readonly status: string
  readonly createdAt: string
  readonly note: string
}
