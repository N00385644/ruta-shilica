import { useMutation, useQuery } from '@tanstack/react-query'

import { content, type PlaceFilters } from '@/lib/content'
import type { Place } from '@/lib/types'

export function usePlaces(filters: PlaceFilters = {}) {
  return useQuery({
    queryKey: ['places', filters],
    queryFn: () => content.listPlaces(filters),
  })
}

export function usePlace(slug: string) {
  return useQuery({
    queryKey: ['place', slug],
    queryFn: () => content.getPlace(slug),
    enabled: slug.length > 0,
  })
}

export function useFestivities() {
  return useQuery({ queryKey: ['festivities'], queryFn: () => content.listFestivities() })
}

export function useBusinesses() {
  return useQuery({ queryKey: ['businesses'], queryFn: () => content.listBusinesses() })
}

export function useFaq() {
  return useQuery({ queryKey: ['faq'], queryFn: () => content.listFaq() })
}

export function useCategories() {
  return useQuery({ queryKey: ['categories'], queryFn: () => content.listCategories() })
}

export function useDistricts() {
  return useQuery({ queryKey: ['districts'], queryFn: () => content.listDistricts() })
}

export function useRoutes() {
  return useQuery({ queryKey: ['routes'], queryFn: () => content.listRoutes() })
}

/** Ejemplo de mutación de borde: en demo solo simula el guardado local. */
export function useRequestPlaceReview() {
  return useMutation({
    mutationFn: async (place: Place) => {
      if (content.kind === 'demo') {
        await new Promise((resolve) => setTimeout(resolve, 400))
        return { ok: true as const, placeSlug: place.slug }
      }
      throw new Error('La solicitud de revisión se habilitará con el backend conectado.')
    },
  })
}
