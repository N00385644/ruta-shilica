import type { AccessStatus, Business, Difficulty, RouteMode } from '@/lib/types'

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Fácil',
  moderate: 'Moderada',
  difficult: 'Difícil',
}

export const ACCESS_LABELS: Record<AccessStatus, string> = {
  open: 'Acceso abierto',
  restricted: 'Acceso restringido',
  unknown: 'Acceso sin verificar',
}

export const BUSINESS_STATUS_LABELS: Record<Business['status'], string> = {
  pending: 'En revisión',
  active: 'Activo',
  suspended: 'Suspendido',
  closed: 'Cerrado',
}

export const ROUTE_MODE_LABELS: Record<RouteMode, string> = {
  foot: 'A pie',
  bike: 'Bicicleta',
  car: 'Auto',
  motor: 'Motocicleta',
}

/** Nombre legible de una categoría; cae al slug si el catálogo no la trae. */
export function categoryName(
  slug: string,
  categories: readonly { readonly slug: string; readonly name: string }[] | undefined,
): string {
  return categories?.find((category) => category.slug === slug)?.name ?? slug
}

/** Nombre legible de un distrito. */
export function districtName(
  slug: string | null,
  districts: readonly { readonly slug: string; readonly name: string }[] | undefined,
): string {
  if (!slug) return 'Distrito por confirmar'
  return districts?.find((district) => district.slug === slug)?.name ?? slug
}
