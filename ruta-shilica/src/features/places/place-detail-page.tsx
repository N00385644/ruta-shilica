import {
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  CalendarClock,
  CircleHelp,
  ExternalLink,
  MapPin,
  Share2,
  ShieldAlert,
  Ticket,
} from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DemoNotice } from '@/components/ui/demo-notice'
import { EmptyState } from '@/components/ui/empty-state'
import { LinkButton } from '@/components/ui/button'
import { PageHeader } from '@/components/ui/page-header'
import { LoadingAnnouncement, Skeleton } from '@/components/ui/skeleton'
import { VerificationBadge } from '@/components/ui/status-badge'
import { content } from '@/lib/content'
import { formatDate } from '@/lib/format'
import { useCategories, useDistricts, usePlace } from '@/lib/hooks/use-content'
import { useSavedPlaces } from '@/lib/hooks/use-saved-places'
import { PlaceGallery } from '@/features/places/place-gallery'
import { photosForPlace } from '@/lib/photos'
import { visualReferencesForPlace } from '@/lib/visual-references'
import { ACCESS_LABELS, DIFFICULTY_LABELS, categoryName, districtName } from '@/lib/labels'

function Fact({
  icon: Icon,
  term,
  children,
}: {
  readonly icon: typeof MapPin
  readonly term: string
  readonly children: React.ReactNode
}) {
  return (
    <>
      <dt className="flex items-center gap-2 border-t border-line/70 pt-3 text-xs font-bold uppercase tracking-[0.1em] text-muted">
        <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
        {term}
      </dt>
      <dd className="m-0 pb-3 pl-6 text-sm text-ink">{children}</dd>
    </>
  )
}

function Unknown({ children = 'Sin verificar' }: { readonly children?: React.ReactNode }) {
  return <span className="font-semibold text-[#7d3a24]">{children}</span>
}

export function PlaceDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>()
  const place = usePlace(slug)
  const categories = useCategories()
  const districts = useDistricts()
  const { isSaved, save, remove } = useSavedPlaces()
  const [shared, setShared] = useState<string | null>(null)

  if (place.isPending) {
    return (
      <div className="rs-container flex flex-col gap-4 py-8">
        <LoadingAnnouncement label="Cargando ficha" />
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-40" />
        <Skeleton className="h-64" />
      </div>
    )
  }

  if (place.isError) {
    return (
      <div className="rs-container py-8">
        <p role="alert" className="rounded-[var(--radius-card)] border border-teja/40 bg-teja/10 p-4">
          No se pudo cargar la ficha. Revisa tu conexión e inténtalo de nuevo.
        </p>
      </div>
    )
  }

  if (!place.data) {
    return (
      <div className="rs-container py-8">
        <EmptyState
          icon={CircleHelp}
          title="Esta ficha no existe o no está publicada"
          description="Puede que el enlace esté mal escrito o que la ficha siga en borrador. Nada se publica sin verificación."
          action={<LinkButton to="/explorar">Volver a explorar</LinkButton>}
        />
      </div>
    )
  }

  const data = place.data
  const saved = isSaved(data.slug)
  const photos = photosForPlace(data.slug)
  const visualReferences = visualReferencesForPlace(data.slug)

  async function handleSave() {
    if (saved) {
      await remove(data.slug)
      return
    }
    await save({
      slug: data.slug,
      title: data.title,
      summary: data.summary,
      savedAt: new Date().toISOString(),
    })
  }

  async function handleShare() {
    const url = window.location.href
    const payload = { title: data.title, text: data.summary, url }

    try {
      if (navigator.share) {
        await navigator.share(payload)
        setShared('Enlace compartido.')
        return
      }
      await navigator.clipboard.writeText(url)
      setShared('Enlace copiado al portapapeles.')
    } catch {
      setShared('No se pudo compartir automáticamente. Copia la dirección del navegador.')
    }
  }

  return (
    <div className="rs-container flex flex-col gap-8 py-8">
      <PageHeader
        title={data.title}
        description={data.summary}
        backTo={{ to: '/explorar', label: 'Volver a explorar' }}
      >
        <div className="flex flex-wrap gap-2">
          <VerificationBadge status={data.verificationStatus} />
          <Badge tone="info">{categoryName(data.categorySlug, categories.data)}</Badge>
        </div>
      </PageHeader>

      <DemoNotice>{content.notice}</DemoNotice>

      <section
        aria-label="Acciones rápidas y resumen"
        className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-sheet)] border border-line bg-surface p-4 shadow-[var(--shadow-card)] sm:px-5"
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink">
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-4 text-primary" />
            <strong>Distrito:</strong> {districtName(data.districtSlug, districts.data)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldAlert aria-hidden="true" className="size-4 text-primary" />
            <strong>Dificultad:</strong>{' '}
            {data.difficulty ? DIFFICULTY_LABELS[data.difficulty] : 'Sin clasificar'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant={saved ? 'secondary' : 'primary'} onClick={handleSave}>
            {saved ? (
              <BookmarkCheck aria-hidden="true" className="size-5" />
            ) : (
              <Bookmark aria-hidden="true" className="size-5" />
            )}
            {saved ? 'Guardada sin conexión' : 'Guardar sin conexión'}
          </Button>
          <Button variant="secondary" onClick={handleShare}>
            <Share2 aria-hidden="true" className="size-5" />
            Compartir ficha
          </Button>
        </div>
        {shared ? (
          <p role="status" className="m-0 w-full text-xs font-semibold text-primary">
            {shared}
          </p>
        ) : null}
      </section>

      <PlaceGallery key={data.slug} photos={photos} references={visualReferences} />

      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-8">
          <section aria-labelledby="descripcion" className="flex flex-col gap-3">
            <h2 id="descripcion" className="m-0 text-2xl">
              Qué encontrarás
            </h2>
            {data.body.split(/\n{2,}/).map((paragraph, index) => (
              <p key={index} className="rs-measure m-0 text-ink">
                {paragraph}
              </p>
            ))}
          </section>

          {data.risks ? (
            <section
              aria-labelledby="riesgos"
              className="flex gap-3 rounded-[var(--radius-card)] border border-teja/40 bg-teja/10 p-4"
            >
              <ShieldAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teja" />
              <div>
                <h2 id="riesgos" className="m-0 text-base">
                  Riesgos y advertencias
                </h2>
                <p className="m-0 mt-1 text-sm text-ink">{data.risks}</p>
              </div>
            </section>
          ) : null}

          <section aria-labelledby="datos" className="flex flex-col gap-3">
            <h2 id="datos" className="m-0 text-2xl">
              Datos de la ficha
            </h2>
            <dl className="m-0 rounded-[var(--radius-card)] border border-line bg-surface px-4">
              <Fact icon={MapPin} term="Distrito">
                {districtName(data.districtSlug, districts.data)}
              </Fact>
              <Fact icon={Ticket} term="Acceso">
                {data.accessStatus === 'unknown' ? (
                  <Unknown>{ACCESS_LABELS.unknown}</Unknown>
                ) : (
                  ACCESS_LABELS[data.accessStatus]
                )}
              </Fact>
              <Fact icon={ShieldAlert} term="Dificultad">
                {data.difficulty ? (
                  DIFFICULTY_LABELS[data.difficulty]
                ) : (
                  <Unknown>Sin clasificar</Unknown>
                )}
              </Fact>
              <Fact icon={CalendarClock} term="Horario">
                {data.hours ?? <Unknown />}
              </Fact>
              <Fact icon={Ticket} term="Costo">
                {data.cost ?? <Unknown />}
              </Fact>
              <Fact icon={MapPin} term="Coordenadas">
                {data.coordinates ? (
                  <span>
                    {data.coordinates.lat.toFixed(5)}, {data.coordinates.lng.toFixed(5)}
                  </span>
                ) : (
                  <Unknown>No confirmadas en campo. No se muestran en el mapa.</Unknown>
                )}
              </Fact>
            </dl>
            <p className="m-0 text-xs text-muted">
              Última revisión: {formatDate(data.reviewedAt)} · Fuente declarada:{' '}
              {data.sourceUrl ? (
                <a
                  href={data.sourceUrl}
                  className="rs-link inline-flex min-h-7 items-center px-1"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  abrir fuente
                </a>
              ) : (
                <Unknown>pendiente</Unknown>
              )}
            </p>
          </section>

          {data.media.length > 0 ? (
            <section aria-labelledby="creditos" className="flex flex-col gap-3">
              <h2 id="creditos" className="m-0 text-2xl">
                Imágenes y créditos
              </h2>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {data.media.map((media) => (
                  <li key={media.id} className="rounded-[var(--radius-card)] border border-line p-4">
                    <p className="m-0 text-sm font-semibold text-ink">{media.author}</p>
                    <p className="m-0 mt-1 text-xs text-muted">
                      {media.license} · {media.alt}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-4 text-xs">
                      <a
                        href={media.sourceUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="rs-link inline-flex min-h-12 items-center gap-1"
                      >
                        Ver original
                        <ExternalLink aria-hidden="true" className="size-3.5" />
                      </a>
                      <a
                        href={media.licenseUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="rs-link inline-flex min-h-12 items-center gap-1"
                      >
                        Texto de la licencia
                        <ExternalLink aria-hidden="true" className="size-3.5" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="m-0 text-xs text-muted">
                Las imágenes se muestran como referencia documental; no son fotografías del
                producto turístico terminado.
              </p>
            </section>
          ) : null}
        </div>

        <aside className="flex h-fit flex-col gap-4 lg:sticky lg:top-24">
          <div className="rs-card flex flex-col gap-2 p-4">
            <h2 className="m-0 text-base">Lectura sin conexión</h2>
            <p className="m-0 text-sm text-muted">
              Al guardar esta ficha se almacena su texto en este dispositivo. No se descargan mapas
              ni teselas.
            </p>
          </div>

          <div className="flex gap-3 rounded-[var(--radius-card)] border border-paja/70 bg-paja/15 p-4">
            <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#6b4e14]" />
            <div>
              <h2 className="m-0 text-base">Antes de viajar</h2>
              <p className="m-0 mt-1 text-sm text-[#4b3f24]">
                Esta es una ficha de demostración. Confirma acceso, horarios y estado del sendero
                con una fuente oficial antes de salir.
              </p>
            </div>
          </div>

          <div className="rounded-[var(--radius-card)] border border-line p-4">
            <h2 className="m-0 text-base">¿Ves un error?</h2>
            <p className="m-0 mt-1 text-sm text-muted">
              El formulario de correcciones se habilitará con el backend conectado. Ningún cambio
              se aplica sin revisión humana.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
