import type { StyleSpecification } from '@maplibre/maplibre-gl-style-spec'
import { Map as MapLibreMap, setWorkerUrl } from 'maplibre-gl'
import mapWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import 'maplibre-gl/dist/maplibre-gl.css'
import { MapPinOff } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { DemoNotice } from '@/components/ui/demo-notice'
import { PageHeader } from '@/components/ui/page-header'
import { content } from '@/lib/content'
import { useDistricts, usePlaces } from '@/lib/hooks/use-content'
import { districtName } from '@/lib/labels'
import { Link } from 'react-router'

// Conserva el archivo del worker en la compilación cuando Vite agrupa esta ruta.
setWorkerUrl(mapWorkerUrl)

/**
 * Encuadre provincial de referencia. No es la coordenada de ninguna ficha:
 * los puntos solo se dibujan cuando existe una coordenada verificada en campo.
 */
const REFERENCE_CENTER: [number, number] = [-78.15, -6.87]

function buildStyle(): StyleSpecification {
  return {
    version: 8,
    sources: {
      osm: {
        type: 'raster',
        tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
        tileSize: 256,
        attribution: '© OpenStreetMap contributors',
      },
    },
    layers: [{ id: 'osm', type: 'raster', source: 'osm' }],
  }
}

export function MapPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const places = usePlaces()
  const districts = useDistricts()

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let map: MapLibreMap | null = null

    try {
      map = new MapLibreMap({
        container,
        style: buildStyle(),
        center: REFERENCE_CENTER,
        zoom: 9,
        attributionControl: { compact: true },
      })

      map.on('load', () => setStatus('ready'))
      map.on('error', () => setStatus('error'))
    } catch {
      setStatus('error')
    }

    return () => {
      map?.remove()
    }
  }, [])

  const rows = places.data ?? []

  return (
    <div className="rs-container flex flex-col gap-6 py-8">
      <PageHeader
        title="Mapa de la provincia"
        description="El mapa muestra el encuadre provincial. Los puntos de cada ficha aparecerán solo cuando una coordenada esté verificada en campo."
      />

      <DemoNotice>{content.notice}</DemoNotice>

      <section aria-labelledby="mapa-titulo" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="mapa-titulo" className="m-0 text-2xl">
            Vista referencial
          </h2>
          <p className="m-0 flex items-center gap-1.5 text-xs font-semibold text-muted">
            <MapPinOff aria-hidden="true" className="size-4" />
            0 puntos verificados
          </p>
        </div>

        <div
          role="region"
          aria-label="Mapa provincial de referencia con teselas de OpenStreetMap"
          aria-describedby="mapa-descripcion"
          className="relative h-[380px] overflow-hidden rounded-[var(--radius-sheet)] border border-line bg-paja/20 sm:h-[460px]"
        >
          <div ref={containerRef} className="absolute inset-0" />

          {status === 'loading' ? (
            <p
              role="status"
              className="absolute inset-x-0 bottom-0 m-0 bg-surface/90 px-4 py-2 text-xs text-muted"
            >
              Cargando teselas del mapa…
            </p>
          ) : null}

          {status === 'error' ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface p-6 text-center">
              <MapPinOff aria-hidden="true" className="size-8 text-muted" />
              <p className="m-0 text-sm font-semibold text-ink">
                No se pudo cargar el mapa. Puede que no haya conexión o que las teselas estén
                bloqueadas.
              </p>
              <p className="m-0 text-xs text-muted">
                La lista de lugares de abajo no depende del mapa.
              </p>
            </div>
          ) : null}
        </div>

        <p id="mapa-descripcion" className="m-0 text-xs text-muted">
          El encuadre es una referencia provincial, no la ubicación de un lugar. No se dibujan
          marcadores aproximados: un pin sin verificación sería un dato inventado.
        </p>
      </section>

      <section aria-labelledby="lista-lugares" className="flex flex-col gap-3">
        <h2 id="lista-lugares" className="m-0 text-2xl">
          Alternativa en lista
        </h2>
        <p className="m-0 text-sm text-muted">
          Toda la información del mapa está disponible como texto. {rows.length} fichas en el
          inventario preliminar.
        </p>

        <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
          {rows.map((place) => (
            <li key={place.id}>
              <Link
                to={`/lugares/${place.slug}`}
                className="flex min-h-12 items-center justify-between gap-3 rounded-[var(--radius-field)] border border-line bg-surface px-4 text-sm font-semibold text-primary"
              >
                <span>{place.title}</span>
                <span className="text-xs font-normal text-muted">
                  {districtName(place.districtSlug, districts.data)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
