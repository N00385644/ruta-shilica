import { BadgeCheck, Clock, MapPin, Phone, Store } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { DemoNotice } from '@/components/ui/demo-notice'
import { DocumentaryPhotoCard } from '@/components/ui/documentary-photo-card'
import { EmptyState } from '@/components/ui/empty-state'
import { PageHeader } from '@/components/ui/page-header'
import { PhotoCredit } from '@/components/ui/photo-credit'
import { content } from '@/lib/content'
import { useBusinesses } from '@/lib/hooks/use-content'
import { BUSINESS_STATUS_LABELS } from '@/lib/labels'
import { PHOTOS, photoForBusiness } from '@/lib/photos'

const STEPS = [
  {
    title: 'Verificación del negocio',
    text: 'RUC o documento, dirección y una persona responsable. Sin esto no se publica nada.',
  },
  {
    title: 'Catálogo y precios reales',
    text: 'Cada producto tiene precio vigente y stock. Nada de “consultar precio” como norma.',
  },
  {
    title: 'Pedidos con reglas claras',
    text: 'Límite del piloto: hasta S/ 80 y 10 kg. El pago se confirma en el servidor, no con una captura.',
  },
] as const

export function BusinessesPage() {
  const businesses = useBusinesses()
  const rows = businesses.data ?? []

  return (
    <div className="rs-container flex flex-col gap-8 py-8">
      <PageHeader
        eyebrow="Directorio y reglas de venta"
        folio="03 / Negocios"
        title="Negocios de la provincia"
        description="Directorio de comercio local. En esta versión solo hay registros de demostración: ningún negocio real está listado."
      />

      <DemoNotice>{content.notice}</DemoNotice>

      <section aria-labelledby="calles-comercio" className="flex flex-col gap-4">
        <div>
          <h2 id="calles-comercio" className="m-0 text-2xl sm:text-3xl">
            Calles y comercio local
          </h2>
          <p className="m-0 mt-2 max-w-2xl text-muted">
            Fotografías documentales del centro de Celendín; no representan negocios registrados
            en el directorio.
          </p>
        </div>
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
          {[PHOTOS.calle, PHOTOS.casa].map((photo) => (
            <li key={photo.slug}>
              <DocumentaryPhotoCard
                photo={photo}
                imageClassName="aspect-[16/10]"
              />
            </li>
          ))}
        </ul>
      </section>

      {rows.length === 0 ? (
        <EmptyState
          icon={Store}
          title="Todavía no hay negocios verificados"
          description="El directorio se abre cuando exista al menos un negocio con verificación completa. Preferimos un directorio vacío a uno con datos inventados."
        />
      ) : (
        <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2">
          {rows.map((business) => {
            const photo = photoForBusiness(business.slug)
            return (
              <li key={business.id} className="rs-card flex flex-col overflow-hidden">
                {photo ? (
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-night">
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
                    <Badge tone={business.verified ? 'success' : 'warning'}>
                      {business.verified ? (
                        <>
                          <BadgeCheck aria-hidden="true" className="size-3.5" />
                          Verificado
                        </>
                      ) : (
                        'Registro demo'
                      )}
                    </Badge>
                    <Badge tone="neutral">{BUSINESS_STATUS_LABELS[business.status]}</Badge>
                  </div>

                  <h2 className="m-0 text-xl">{business.name}</h2>
                  <p className="m-0 text-sm text-muted">{business.description}</p>

                  <dl className="m-0 grid gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <dt className="sr-only">Dirección</dt>
                      <MapPin aria-hidden="true" className="size-4 text-primary" />
                      <dd className="m-0">{business.address ?? 'Dirección sin verificar'}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <dt className="sr-only">Horario</dt>
                      <Clock aria-hidden="true" className="size-4 text-primary" />
                      <dd className="m-0">{business.hours ?? 'Horario sin verificar'}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <dt className="sr-only">Teléfono</dt>
                      <Phone aria-hidden="true" className="size-4 text-primary" />
                      <dd className="m-0">{business.phone ?? 'Teléfono sin verificar'}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <section aria-labelledby="como-funciona" className="flex flex-col gap-4">
        <h2 id="como-funciona" className="m-0 text-2xl">
          Cómo entra un negocio al directorio
        </h2>
        <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
              <p className="m-0 font-display text-3xl font-semibold text-paja">{index + 1}</p>
              <h3 className="m-0 mt-2 text-lg">{step.title}</h3>
              <p className="m-0 mt-1 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="m-0 text-sm text-muted">
          El alta de negocios se habilitará cuando el backend y la verificación estén conectados.
          No se reciben datos por canales informales en esta demo.
        </p>
      </section>
    </div>
  )
}
