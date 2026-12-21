import { useCallback, useEffect, useState } from 'react'

import { listSavedPlaces, removePlace, savePlace, type SavedPlace } from '@/lib/offline/db'

interface SavedPlacesState {
  readonly places: readonly SavedPlace[]
  readonly loading: boolean
  readonly save: (place: SavedPlace) => Promise<void>
  readonly remove: (slug: string) => Promise<void>
  readonly isSaved: (slug: string) => boolean
}

export function useSavedPlaces(): SavedPlacesState {
  const [places, setPlaces] = useState<readonly SavedPlace[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    const rows = await listSavedPlaces()
    setPlaces(rows)
    setLoading(false)
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const save = useCallback(
    async (place: SavedPlace) => {
      await savePlace(place)
      await refresh()
    },
    [refresh],
  )

  const remove = useCallback(
    async (slug: string) => {
      await removePlace(slug)
      await refresh()
    },
    [refresh],
  )

  const isSaved = useCallback((slug: string) => places.some((p) => p.slug === slug), [places])

  return { places, loading, save, remove, isSaved }
}
