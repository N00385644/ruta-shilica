/** Utilidades de presentación sin dependencias externas. */

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

const DATE_FORMATTER = new Intl.DateTimeFormat('es-PE', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'America/Lima',
})

export function formatDate(iso: string | null): string {
  if (!iso) return 'Fecha por confirmar'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'Fecha por confirmar'
  return DATE_FORMATTER.format(date)
}

export function formatSoles(cents: number): string {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
  }).format(cents / 100)
}

export function pluralize(count: number, singular: string, plural: string): string {
  return count === 1 ? singular : plural
}

/** Corta un texto sin partir palabras, para resúmenes de tarjeta. */
export function truncate(text: string, max = 140): string {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : max).trimEnd()}…`
}
