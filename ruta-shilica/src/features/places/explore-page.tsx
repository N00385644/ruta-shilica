import { Compass, RotateCcw, SearchX } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

import { AtmosphericShader } from '@/components/ui/atmospheric-shader'
import { Button } from '@/components/ui/button'
import { DemoNotice } from '@/components/ui/demo-notice'
import { DocumentaryPhotoCard } from '@/components/ui/documentary-photo-card'
import { EmptyState } from '@/components/ui/empty-state'
import { ParticleTitle } from '@/components/ui/particle-title'
import { PlazaPhoto } from '@/components/ui/plaza-photo'
import { PhotoCredit } from '@/components/ui/photo-credit'
import { SearchField } from '@/components/ui/search-field'
import { LoadingAnnouncement, Skeleton } from '@/components/ui/skeleton'
import { PlaceCard } from '@/features/places/place-card'
import { content } from '@/lib/content'
import { cx, pluralize } from '@/lib/format'
import { useCategories, useDistricts, usePlaces } from '@/lib/hooks/use-content'
import { PHOTOS } from '@/lib/photos'

const SELECT_CLASS =
  'min-h-12 w-full rounded-[var(--radius-field)] border border-line bg-surface px-3 text-base text-ink'

export function ExplorePage() {
  const [params, setParams] = useSearchParams()
  const categories = useCategories()
  const districts = useDistricts()

  const query = params.get('q') ?? ''
  const categorySlug = params.get('categoria') ?? ''
  const districtSlug = params.get('distrito') ?? ''

  const filters = useMemo(
    () => ({
      query,
      categorySlug: categorySlug || undefined,
      districtSlug: districtSlug || undefined,
    }),
    [query, categorySlug, districtSlug],
  )

  const places = usePlaces(filters)
  const results = places.data ?? []

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) {
      next.set(key, value)
    } else {
      next.delete(key)
    }
    setParams(next, { replace: true })
  }

  const hasFilters = Boolean(query || categorySlug || districtSlug)

  return (
    <div className="rs-container flex flex-col gap-6 py-6 sm:py-8">
      <header className="relative grid overflow-hidden rounded-[var(--radius-sheet)] bg-brand-blue shadow-[var(--shadow-raised)] md:grid-cols-[0.95fr_1.05fr]">
        <AtmosphericShader variant="atlas" className="opacity-65" />
        <div className="relative z-10 flex flex-col justify-center px-6 py-8 text-toquilla sm:px-10 md:px-12 md:py-10">
          <p className="m-0 mb-2 font-semibold tracking-wide text-brand-gold-light">Guía de destinos</p>
          <h1 className="m-0 text-[clamp(2.3rem,5.4vw,4.9rem)] leading-[0.98] tracking-tight text-toquilla">
            <ParticleTitle tone="light" density="hero">
              Explorar Celendín
            </ParticleTitle>
          </h1>
          <p className="m-0 mt-3 max-w-[32ch] text-base text-toquilla/95 sm:text-lg">
            Busca por palabra clave, distrito o categoría en un solo paso.
          </p>
        </div>
        <figure className="relative z-10 m-0 aspect-[4/3] overflow-hidden bg-brand-night md:aspect-[1.52]">
          <PlazaPhoto priority />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081f2d]/85 via-transparent to-transparent"
          />
          <figcaption className="absolute bottom-3 right-3 rounded-lg border border-white/20 bg-brand-night/90 px-3 py-2 text-toquilla backdrop-blur-md">
            <p className="m-0 text-sm font-semibold">Plaza Mayor de Celendín</p>
            <PhotoCredit photo={PHOTOS.catedral} />
          </figcaption>
        </figure>
      </header>

      {content.kind === 'demo' && <DemoNotice>{content.notice}</DemoNotice>}

      <section
        id="buscar"
        aria-label="Filtros de búsqueda"
        className="flex flex-col gap-4 rounded-[var(--radius-sheet)] border border-line bg-surface p-4 shadow-[var(--shadow-card)] sm:p-5"
      >
        <div className="grid gap-4 md:grid-cols-[1.45fr_1fr_1fr]">
          <SearchField
            id="buscar-lugares"
            label="Buscar"
            value={query}
            onChange={(value) => updateParam('q', value)}
            placeholder="Cascada, mirador, plaza…"
          />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="filtro-categoria" className="text-sm font-semibold text-ink">
              Categoría
            </label>
            <select
              id="filtro-categoria"
              className={SELECT_CLASS}
              value={categorySlug}
              onChange={(event) => updateParam('categoria', event.target.value)}
            >
              <option value="">Todas</option>
              {(categories.data ?? []).map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="filtro-distrito" className="text-sm font-semibold text-ink">
              Distrito
            </label>
            <select
              id="filtro-distrito"
              className={SELECT_CLASS}
              value={districtSlug}
              onChange={(event) => updateParam('distrito', event.target.value)}
            >
              <option value="">Todos</option>
              {(districts.data ?? []).map((district) => (
                <option key={district.slug} value={district.slug}>
                  {district.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {(categories.data ?? []).length > 0 && (
          <div className="flex flex-col gap-2 border-t border-line/70 pt-3">
            <span className="text-xs font-semibold text-muted">Atajos por categoría</span>
            <div role="group" aria-label="Filtrar por categoría rápida" className="rs-scroll-x">
              <button
                type="button"
                aria-pressed={!categorySlug}
                onClick={() => updateParam('categoria', '')}
                className={cx(
                  'inline-flex min-h-12 shrink-0 cursor-pointer items-center rounded-full border px-4 text-sm font-semibold transition-colors',
                  !categorySlug
                    ? 'border-primary bg-primary text-primary-ink'
                    : 'border-line bg-bg text-ink hover:border-primary/40 hover:bg-primary/8',
                )}
              >
                Todas
              </button>
              {(categories.data ?? []).map((category) => {
                const active = categorySlug === category.slug
                return (
                  <button
                    key={category.slug}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateParam('categoria', active ? '' : category.slug)}
                    className={cx(
                      'inline-flex min-h-12 shrink-0 cursor-pointer items-center rounded-full border px-4 text-sm font-semibold transition-colors',
                      active
                        ? 'border-primary bg-primary text-primary-ink'
                        : 'border-line bg-bg text-ink hover:border-primary/40 hover:bg-primary/8',
                    )}
                  >
                    {category.name}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="m-0 text-sm font-semibold text-ink">
          {places.isPending
            ? 'Buscando fichas…'
            : `${results.length} ${pluralize(results.length, 'ficha encontrada', 'fichas encontradas')}`}
        </p>
        {hasFilters ? (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setParams(new URLSearchParams(), { replace: true })}
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            Limpiar filtros
          </Button>
        ) : null}
      </div>

      {places.isPending ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <LoadingAnnouncement />
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-44" />
          ))}
        </div>
      ) : places.isError ? (
        <p role="alert" className="rounded-[var(--radius-card)] border border-teja/40 bg-teja/10 p-4">
          No se pudo cargar el inventario. Revisa tu conexión e inténtalo otra vez.
        </p>
      ) : results.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="Sin resultados con estos filtros"
          description="Prueba con otra palabra o quita el filtro de categoría o distrito. El inventario todavía es pequeño y muchas fichas no tienen distrito confirmado."
          action={
            <Button variant="secondary" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
              Limpiar filtros
            </Button>
          }
        />
      ) : (
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((place) => (
            <li key={place.id} className="relative">
              <PlaceCard place={place} categories={categories.data} districts={districts.data} />
            </li>
          ))}
        </ul>
      )}

      <p className="m-0 flex items-center gap-2 text-xs text-muted">
        <Compass aria-hidden="true" className="size-4 shrink-0" />
        Selecciona «Todos» para incluir fichas sin distrito confirmado.
      </p>

      <section aria-labelledby="fotos-celendin" className="flex flex-col gap-4 border-t border-line pt-6">
        <div>
          <h2 id="fotos-celendin" className="m-0 text-2xl sm:text-3xl">
            Celendín en fotografías
          </h2>
          <p className="m-0 mt-2 max-w-2xl text-muted">
            Imágenes documentales de la ciudad y la provincia; los atractivos pendientes de toma
            en campo incluyen vistas referenciales junto a enlaces externos verificados.
          </p>
        </div>
        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:gap-4 lg:grid-cols-4">
          {[PHOTOS.panoramica, PHOTOS.plaza1998, PHOTOS.calle, PHOTOS.montana].map((photo) => (
            <li key={photo.slug}>
              <DocumentaryPhotoCard
                photo={photo}
                imageClassName="aspect-[4/3]"
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
