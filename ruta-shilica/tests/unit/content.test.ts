import { describe, expect, it } from 'vitest'

import { content, filterPlaces } from '@/lib/content'
import { PLACES } from '@/data/demo-content'

describe('filtro de lugares', () => {
  it('busca sin distinguir mayúsculas ni tildes', () => {
    const results = filterPlaces(PLACES, { query: 'CASCADA' })
    expect(results.length).toBeGreaterThan(0)
    expect(results.every((place) => `${place.title} ${place.summary}`.toLowerCase().includes('cascada'))).toBe(true)
  })

  it('filtra por categoría', () => {
    const results = filterPlaces(PLACES, { categorySlug: 'naturaleza' })
    expect(results.every((place) => place.categorySlug === 'naturaleza')).toBe(true)
  })

  it('excluye fichas sin distrito cuando se filtra por distrito', () => {
    const results = filterPlaces(PLACES, { districtSlug: 'sucre' })
    expect(results.every((place) => place.districtSlug === 'sucre')).toBe(true)
  })

  it('devuelve vacío cuando no hay coincidencia', () => {
    expect(filterPlaces(PLACES, { query: 'catedral de lima' })).toEqual([])
  })
})

describe('repositorio demo', () => {
  it('no publica ni verifica ninguna ficha', async () => {
    const places = await content.listPlaces()
    expect(places.length).toBeGreaterThan(0)
    for (const place of places) {
      expect(place.verificationStatus).not.toBe('verified')
      expect(place.publicationStatus).not.toBe('published')
      expect(place.coordinates).toBeNull()
    }
  })

  it('no inventa precios, horarios ni contactos', async () => {
    const places = await content.listPlaces()
    expect(places.every((place) => place.cost === null)).toBe(true)
    expect(places.every((place) => place.hours === null)).toBe(true)
    expect(places.every((place) => place.contact === null)).toBe(true)
  })

  it('encuentra una ficha por slug y devuelve null si no existe', async () => {
    const place = await content.getPlace('cascada-la-novia')
    expect(place?.title).toContain('Cascada')

    expect(await content.getPlace('no-existe')).toBeNull()
  })

  it('marca los negocios demo como no verificados', async () => {
    const businesses = await content.listBusinesses()
    expect(businesses.length).toBeGreaterThan(0)
    expect(businesses.every((business) => business.verified === false)).toBe(true)
  })

  it('no publica fechas de festividades sin confirmar', async () => {
    const festivities = await content.listFestivities()
    expect(festivities.every((festivity) => festivity.verified === false)).toBe(true)
    expect(festivities.every((festivity) => festivity.startsAt === null)).toBe(true)
  })
})
