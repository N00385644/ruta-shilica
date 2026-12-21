import { use } from 'react'

import { SeasonThemeContext } from '@/app/season-theme'

export function useSeasonTheme() {
  const context = use(SeasonThemeContext)
  if (!context) {
    throw new Error('useSeasonTheme debe usarse dentro de <SeasonThemeProvider>.')
  }
  return context
}
