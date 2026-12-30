import { CalendarDays, ExternalLink, Palette, RotateCcw } from 'lucide-react'

import { useSeasonTheme } from '@/app/use-season-theme'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DemoNotice } from '@/components/ui/demo-notice'
import { DocumentaryPhotoCard } from '@/components/ui/documentary-photo-card'
import { PageHeader } from '@/components/ui/page-header'
import { PhotoCredit } from '@/components/ui/photo-credit'
import { SEASONAL_THEMES } from '@/data/demo-content'
import { content } from '@/lib/content'
import { formatDate } from '@/lib/format'
import { useFestivities } from '@/lib/hooks/use-content'
import { PHOTOS, photoForFestivity } from '@/lib/photos'
import type { SeasonThemeId } from '@/lib/types'

const SWATCHES: Record<SeasonThemeId, readonly string[]> = {
  clasico: ['#174A80', '#79BCE2', '#F7F3E9', '#D6AD54'],
  carnaval: ['#185DA5', '#F2B632', '#C84057', '#329B8A'],
  'semana-santa': ['#483653', '#957C9B', '#F7F3E9', '#CBB68B'],
  'virgen-del-carmen': ['#102C53', '#D6AD54', '#F7F3E9', '#79BCE2'],
  'corpus-christi': ['#3D6548', '#D6AD54', '#F7F3E9', '#CBB68B'],
  'fiestas-patrias': ['#A52232', '#FFFFFF', '#F7F3E9', '#242925'],
  navidad: ['#244A38', '#D6AD54', '#8D3830', '#F7F3E9'],
}

const PRIORITY_LABEL = {
  low: 'Prioridad baja',
  normal: 'Prioridad normal',
  high: 'Prioridad alta',
  exclusive: 'Fiesta patronal',
} as const

export function CulturePage() {
  const festivities = useFestivities()
  const { theme, preview, setPreview } = useSeasonTheme()

  const rows = festivities.data ?? []

  return (
    <div className="rs-container flex flex-col gap-8 py-8">
      <PageHeader
        eyebrow="Calendario, fiestas y memoria"
        folio="02 / Cultura"
        title="Cultura y festividades"
        description="El calendario de Celendín, sin fechas inventadas. Cuando el programa oficial no está confirmado, la app lo dice."
      />

      <DemoNotice>{content.notice}</DemoNotice>

      <section aria-labelledby="memoria-celendin" className="flex flex-col gap-4">
        <div>
          <h2 id="memoria-celendin" className="m-0 text-2xl sm:text-3xl">
            Memoria y patrimonio
          </h2>
          <p className="m-0 mt-2 max-w-2xl text-muted">
            La Plaza Mayor y sus edificios en distintas épocas. Estas fotos documentan la ciudad,
            no un programa festivo vigente.
          </p>
        </div>
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {[PHOTOS.plaza1998, PHOTOS.plazaUno, PHOTOS.plazaTres].map((photo) => (
            <li key={photo.slug}>
              <DocumentaryPhotoCard
                photo={photo}
                imageClassName="aspect-[4/3]"
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="calendario" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="rs-eyebrow m-0">Calendario</p>
            <h2 id="calendario" className="m-0 text-2xl sm:text-3xl">
              El año festivo
            </h2>
          </div>
          <Badge tone="pending">Todas las fechas pendientes de fuente oficial</Badge>
        </div>

        <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2">
          {rows.map((festivity) => {
            const hasDates = Boolean(festivity.startsAt && festivity.endsAt)
            const photo = photoForFestivity(festivity.slug)
            return (
              <li key={festivity.id} className="rs-card flex flex-col overflow-hidden">
                {photo ? (
                  <div className="relative aspect-[16/9] overflow-hidden bg-brand-night">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      className="block size-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081f2d]/80 via-transparent to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-end p-3">
                      <PhotoCredit photo={photo} tone="dark" className="justify-end text-right" />
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={festivity.verified ? 'success' : 'warning'}>
                      {festivity.verified ? 'Programa verificado' : 'Sin verificar'}
                    </Badge>
                    <Badge tone="neutral">{PRIORITY_LABEL[festivity.priority]}</Badge>
                  </div>

                  <h3 className="m-0 text-xl">{festivity.title}</h3>
                  <p className="m-0 text-sm text-muted">{festivity.description}</p>

                  <p className="m-0 flex items-start gap-2 text-sm text-ink">
                    <CalendarDays aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>
                      {hasDates
                        ? `${formatDate(festivity.startsAt)} – ${formatDate(festivity.endsAt)}`
                        : festivity.dateNote}
                    </span>
                  </p>

                  {festivity.programUrl ? (
                    <a
                      href={festivity.programUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="rs-link inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-semibold"
                    >
                      Programa oficial
                      <ExternalLink aria-hidden="true" className="size-4" />
                    </a>
                  ) : (
                    <p className="m-0 text-xs text-muted">
                      Sin enlace oficial todavía. No se enlazan programas de años anteriores como si
                      fueran vigentes.
                    </p>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section
        aria-labelledby="temas"
        className="flex flex-col gap-4 rounded-[var(--radius-sheet)] border border-line bg-surface p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="rs-eyebrow m-0">Identidad visual</p>
            <h2 id="temas" className="m-0 text-2xl sm:text-3xl">
              Temas estacionales
            </h2>
            <p className="m-0 text-muted">
              Cada tema solo cambia tokens de color y un patrón decorativo. La navegación, el
              contraste, los botones y el orden del contenido no cambian nunca.
            </p>
          </div>
          {preview ? (
            <Button variant="secondary" size="sm" onClick={() => setPreview(null)}>
              <RotateCcw aria-hidden="true" className="size-4" />
              Volver al tema activo
            </Button>
          ) : null}
        </div>

        <p aria-live="polite" className="m-0 text-sm text-muted">
          Tema aplicado: <strong className="text-ink">{theme}</strong>
          {preview ? ' (vista previa local, no guardada en el servidor)' : ' (según la fecha real)'}
        </p>

        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {SEASONAL_THEMES.map((seasonTheme) => {
            const isActive = theme === seasonTheme.id
            return (
              <li
                key={seasonTheme.id}
                className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-line p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="m-0 text-lg">{seasonTheme.label}</h3>
                  {isActive ? <Badge tone="success">En uso</Badge> : null}
                </div>

                <div className="flex gap-1.5" aria-hidden="true">
                  {SWATCHES[seasonTheme.id].map((color) => (
                    <span
                      key={color}
                      className="size-7 rounded-full border border-black/10"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                <p className="m-0 text-xs text-muted">{seasonTheme.description}</p>
                <p className="m-0 text-xs text-muted">Movimiento: {seasonTheme.motion}</p>

                <Button
                  variant="ghost"
                  size="sm"
                  className="justify-start"
                  aria-pressed={preview === seasonTheme.id}
                  onClick={() =>
                    setPreview(preview === seasonTheme.id ? null : seasonTheme.id)
                  }
                >
                  <Palette aria-hidden="true" className="size-4" />
                  {preview === seasonTheme.id ? 'Quitar vista previa' : 'Probar este tema'}
                </Button>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
