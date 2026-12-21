import { describe, expect, it } from 'vitest'

import { FESTIVITIES } from '@/data/demo-content'
import { findActiveFestivity, hasVerifiedDates, themeForDate } from '@/lib/season'
import type { Festivity } from '@/lib/types'

function festivity(overrides: Partial<Festivity>): Festivity {
  return {
    id: 'fest-test',
    slug: 'test',
    title: 'Prueba',
    themeId: 'carnaval',
    priority: 'normal',
    startsAt: null,
    endsAt: null,
    description: '',
    dateNote: '',
    programUrl: null,
    verified: false,
    ...overrides,
  }
}

describe('tema estacional', () => {
  it('usa el tema clásico cuando ninguna fecha está verificada', () => {
    expect(themeForDate(new Date('2026-02-10T12:00:00Z'))).toBe('clasico')
    expect(FESTIVITIES.every((festivity) => festivity.startsAt === null)).toBe(true)
  })

  it('una festividad sin verificar nunca se activa aunque tenga fechas', () => {
    const active = findActiveFestivity(
      [
        festivity({
          startsAt: '2026-02-01T00:00:00Z',
          endsAt: '2026-02-28T00:00:00Z',
          verified: false,
        }),
      ],
      new Date('2026-02-10T12:00:00Z'),
    )
    expect(active).toBeNull()
  })

  it('activa la festividad verificada dentro del rango', () => {
    const active = findActiveFestivity(
      [
        festivity({
          startsAt: '2026-02-01T00:00:00Z',
          endsAt: '2026-02-28T00:00:00Z',
          verified: true,
        }),
      ],
      new Date('2026-02-10T12:00:00Z'),
    )
    expect(active?.themeId).toBe('carnaval')
  })

  it('ignora fechas inválidas', () => {
    const active = findActiveFestivity(
      [festivity({ startsAt: 'ayer', endsAt: 'mañana', verified: true })],
      new Date('2026-02-10T12:00:00Z'),
    )
    expect(active).toBeNull()
  })

  it('detecta si un rango está confirmado', () => {
    expect(hasVerifiedDates({ startsAt: null, endsAt: null })).toBe(false)
    expect(hasVerifiedDates({ startsAt: '2026-01-01', endsAt: '2026-01-02' })).toBe(true)
  })
})
