import type { SeasonThemeId } from '@/lib/types'

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TEMA ESTACIONAL DEL SITIO · cambio manual
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * Cambia SOLO la línea de `ACTIVE_SEASON` y guarda el archivo. El tema se aplica
 * a toda la app en la siguiente recarga, sin depender de la fecha del sistema.
 * Así puedes ponerlo unos días antes o unos días después de la festividad.
 *
 * Valores válidos (`SeasonThemeId`):
 *   'clasico'             Azul Edén · tema base, cualquier época del año
 *   'carnaval'            Azul vivo + rojo festivo (febrero)
 *   'semana-santa'        Ciruela y lila (marzo / abril)
 *   'corpus-christi'      Verde campiña + oro (junio)
 *   'virgen-del-carmen'   Azul noche + oro (16 de julio)
 *   'fiestas-patrias'     Rojo patrio (28 de julio)
 *   'navidad'             Verde pino + oro (diciembre)
 *   'auto'                Vuelve al cálculo por fecha verificada (no recomendado
 *                         mientras las fechas oficiales no estén cargadas)
 *
 * Nota: un tema solo cambia tokens de color. No altera estructura, navegación,
 * acciones ni contraste, según la regla 12 del AGENTS.md.
 */
export const ACTIVE_SEASON: SeasonThemeId | 'auto' = 'clasico'

/** Nombre legible del tema, para mostrarlo en Cultura y Perfil. */
export const SEASON_LABEL: Record<SeasonThemeId | 'auto', string> = {
  clasico: 'Clásico · Azul Edén',
  carnaval: 'Carnaval',
  'semana-santa': 'Semana Santa',
  'corpus-christi': 'Corpus Christi',
  'virgen-del-carmen': 'Virgen del Carmen',
  'fiestas-patrias': 'Fiestas Patrias',
  navidad: 'Navidad',
  auto: 'Automático por fecha',
}
