import { describe, expect, it } from 'vitest'

import { formatDate, formatSoles, pluralize, truncate } from '@/lib/format'

describe('formatDate', () => {
  it('devuelve un texto explícito cuando no hay fecha', () => {
    expect(formatDate(null)).toBe('Fecha por confirmar')
  })

  it('no inventa una fecha con un valor inválido', () => {
    expect(formatDate('no-es-una-fecha')).toBe('Fecha por confirmar')
  })

  it('formatea en la zona de Lima', () => {
    expect(formatDate('2026-07-16T05:00:00.000Z')).toContain('2026')
  })
})

describe('formatSoles', () => {
  it('convierte céntimos a soles', () => {
    expect(formatSoles(1050)).toContain('10.50')
  })
})

describe('pluralize', () => {
  it('elige singular y plural', () => {
    expect(pluralize(1, 'ficha', 'fichas')).toBe('ficha')
    expect(pluralize(0, 'ficha', 'fichas')).toBe('fichas')
  })
})

describe('truncate', () => {
  it('no corta palabras a la mitad', () => {
    const result = truncate('una cascada con bosque de neblina y senderos', 25)
    expect(result.endsWith('…')).toBe(true)
    expect(result).not.toContain('  ')
  })

  it('devuelve el texto intacto si cabe', () => {
    expect(truncate('corto', 20)).toBe('corto')
  })
})
