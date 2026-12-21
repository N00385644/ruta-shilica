import { ClipboardList, ShieldAlert } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { DemoNotice } from '@/components/ui/demo-notice'
import { PageHeader } from '@/components/ui/page-header'
import { PublicationBadge, VerificationBadge } from '@/components/ui/status-badge'
import { CoplaModerationQueue } from '@/features/coplero'
import { content } from '@/lib/content'
import { formatDate } from '@/lib/format'
import { usePlaces } from '@/lib/hooks/use-content'
import type { VerificationStatus } from '@/lib/types'

const STATUS_ORDER: readonly VerificationStatus[] = [
  'verified',
  'pending_review',
  'draft',
  'rejected',
]

export function AdminPage() {
  const places = usePlaces()
  const rows = places.data ?? []

  const counts = STATUS_ORDER.map((status) => ({
    status,
    total: rows.filter((place) => place.verificationStatus === status).length,
  }))

  return (
    <div className="rs-container flex flex-col gap-6 py-8">
      <PageHeader
        title="Revisión de contenido"
        description="Revisa el inventario y los aportes de la comunidad. Las acciones editoriales requieren sesión con rol y RLS activo."
      />

      <DemoNotice>{content.notice}</DemoNotice>

      <div className="flex gap-3 rounded-[var(--radius-card)] border border-teja/40 bg-teja/10 p-4">
        <ShieldAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teja" />
        <p className="m-0 text-sm text-ink">
          En modo demo no existe autenticación ni roles. Ningún contenido se aprueba desde el
          navegador; en producción, las políticas RLS autorizan las decisiones editoriales.
        </p>
      </div>

      <CoplaModerationQueue />

      <section aria-labelledby="resumen" className="flex flex-col gap-3">
        <h2 id="resumen" className="m-0 text-xl">
          Resumen
        </h2>
        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4">
          {counts.map(({ status, total }) => (
            <li key={status} className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
              <p className="m-0 font-display text-3xl font-semibold text-primary">{total}</p>
              <div className="mt-2">
                <VerificationBadge status={status} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cola" className="flex flex-col gap-3">
        <h2 id="cola" className="m-0 flex items-center gap-2 text-xl">
          <ClipboardList aria-hidden="true" className="size-5 text-primary" />
          Cola de fichas
        </h2>

        <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Fichas del inventario con estado de verificación y publicación
            </caption>
            <thead>
              <tr className="border-b border-line bg-bg/60">
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Ficha
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Verificación
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Publicación
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Revisión
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Fuente
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((place) => (
                <tr key={place.id} className="border-b border-line/70 last:border-b-0">
                  <th scope="row" className="px-4 py-3 font-semibold text-ink">
                    {place.title}
                    <span className="block text-xs font-normal text-muted">{place.slug}</span>
                  </th>
                  <td className="px-4 py-3">
                    <VerificationBadge status={place.verificationStatus} />
                  </td>
                  <td className="px-4 py-3">
                    <PublicationBadge status={place.publicationStatus} />
                  </td>
                  <td className="px-4 py-3 text-muted">{formatDate(place.reviewedAt)}</td>
                  <td className="px-4 py-3">
                    {place.sourceUrl ? (
                      <a
                        href={place.sourceUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="rs-link"
                      >
                        Abrir
                      </a>
                    ) : (
                      <Badge tone="danger">Falta</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
