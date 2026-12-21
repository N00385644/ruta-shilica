/**
 * Resolución del tema estacional.
 *
 * Un tema solo cambia tokens visuales (ADR 0003 / AGENTS.md regla 12).
 * El tema se elige a mano en `src/lib/season-config.ts`, porque la persona
 * responsable lo activa unos días antes o después de la festividad. `auto`
 * queda solo como escape: vuelve al cálculo por fecha verificada.
 */

import { FESTIVITIES } from '@/data/demo-content'
import { ACTIVE_SEASON } from '@/lib/season-config'
import type { Festivity, SeasonThemeId } from '@/lib/types'

export const THEME_STORAGE_KEY = 'ruta-shilica:theme-preview'

interface DateRange {
  readonly startsAt: string | null
  readonly endsAt: string | null
}

/**
 * Devuelve la festividad cuyo rango contiene `now`, o `null`.
 * Las festividades sin fechas verificadas nunca ganan.
 */
export function findActiveFestivity(
  festivities: readonly Festivity[],
  now: Date = new Date(),
): Festivity | null {
  const time = now.getTime()

  for (const festivity of festivities) {
    if (!festivity.verified) continue
    if (!festivity.startsAt || !festivity.endsAt) continue

    const start = Date.parse(festivity.startsAt)
    const end = Date.parse(festivity.endsAt)
    if (Number.isNaN(start) || Number.isNaN(end)) continue

    if (time >= start && time <= end) return festivity
  }

  return null
}

export function themeForDate(now: Date = new Date()): SeasonThemeId {
  // El tema elegido a mano manda siempre; la fecha solo se usa si está en `auto`.
  if (ACTIVE_SEASON !== 'auto') return ACTIVE_SEASON
  return findActiveFestivity(FESTIVITIES, now)?.themeId ?? 'clasico'
}

export function hasVerifiedDates({ startsAt, endsAt }: DateRange): boolean {
  return Boolean(startsAt && endsAt)
}

/** Aplica el tema al documento. Solo toca `data-theme`. */
export function applyTheme(theme: SeasonThemeId): void {
  document.documentElement.dataset.theme = theme
}

export function readThemePreview(): SeasonThemeId | null {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (!stored) return null
    return stored as SeasonThemeId
  } catch {
    return null
  }
}

export function saveThemePreview(theme: SeasonThemeId | null): void {
  try {
    if (theme === null) {
      window.localStorage.removeItem(THEME_STORAGE_KEY)
    } else {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    }
  } catch {
    // Almacenamiento bloqueado (modo privado): la vista previa dura la sesión.
  }
}
