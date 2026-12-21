import { createContext, useCallback, useEffect, useMemo, useState } from 'react'

import {
  applyTheme,
  readThemePreview,
  saveThemePreview,
  themeForDate,
} from '@/lib/season'
import type { SeasonThemeId } from '@/lib/types'

interface SeasonThemeContextValue {
  /** Tema que corresponde a la fecha real (o `clasico` si nada está verificado). */
  readonly activeTheme: SeasonThemeId
  /** Tema aplicado ahora mismo: la vista previa manda sobre el activo. */
  readonly theme: SeasonThemeId
  readonly preview: SeasonThemeId | null
  readonly setPreview: (theme: SeasonThemeId | null) => void
}

export const SeasonThemeContext = createContext<SeasonThemeContextValue | null>(null)

export function SeasonThemeProvider({ children }: { readonly children: React.ReactNode }) {
  const [activeTheme] = useState<SeasonThemeId>(() => themeForDate())
  const [preview, setPreviewState] = useState<SeasonThemeId | null>(() => readThemePreview())

  const theme = preview ?? activeTheme

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  const setPreview = useCallback((next: SeasonThemeId | null) => {
    setPreviewState(next)
    saveThemePreview(next)
  }, [])

  const value = useMemo(
    () => ({ activeTheme, theme, preview, setPreview }),
    [activeTheme, theme, preview, setPreview],
  )

  return <SeasonThemeContext.Provider value={value}>{children}</SeasonThemeContext.Provider>
}
