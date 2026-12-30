import { Bot, FileCheck2, Lock, MessageCircleQuestion } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { DemoNotice } from '@/components/ui/demo-notice'
import { DocumentaryPhotoCard } from '@/components/ui/documentary-photo-card'
import { PageHeader } from '@/components/ui/page-header'
import { content } from '@/lib/content'
import { useFaq } from '@/lib/hooks/use-content'
import { PHOTOS } from '@/lib/photos'

export function GuidePage() {
  const faq = useFaq()
  const rows = faq.data ?? []

  return (
    <div className="rs-container flex flex-col gap-8 py-8">
      <PageHeader
        eyebrow="Preguntas frecuentes y reglas"
        folio="04 / Guía"
        title="Guía Shilica"
        description="Preguntas frecuentes y reglas del asistente. La app prefiere decir “no lo sé” antes que inventar un dato local."
      />

      <DemoNotice>{content.notice}</DemoNotice>

      <section aria-label="Archivo y lectura local" className="grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <DocumentaryPhotoCard photo={PHOTOS.biblioteca} imageClassName="aspect-[16/10]" />
        <div className="rs-card flex flex-col gap-2 p-5 sm:p-6">
          <p className="rs-eyebrow m-0">Fuentes antes que suposiciones</p>
          <h2 className="m-0 text-xl sm:text-2xl">Información respaldada en terreno</h2>
          <p className="m-0 text-sm leading-relaxed text-muted">
            Cada respuesta de la Guía Shilica enlaza con su fuente documental o declara con claridad
            lo que todavía falta confirmar en Celendín y sus distritos.
          </p>
        </div>
      </section>

      <section aria-labelledby="preguntas" className="flex flex-col gap-4">
        <h2 id="preguntas" className="m-0 text-2xl sm:text-3xl">
          Preguntas frecuentes
        </h2>

        <div className="flex flex-col gap-3">
          {rows.map((entry) => (
            <details
              key={entry.id}
              className="group rounded-[var(--radius-card)] border border-line bg-surface p-4 open:shadow-[var(--shadow-card)]"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 text-base font-semibold text-primary">
                <span className="flex items-start gap-2">
                  <MessageCircleQuestion aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                  {entry.question}
                </span>
                <span aria-hidden="true" className="text-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="mt-3 flex flex-col gap-3 border-t border-line/70 pt-3">
                <p className="m-0 text-sm text-ink">{entry.answer}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={entry.verified ? 'success' : 'warning'}>
                    {entry.verified ? 'Dato estable' : 'Respuesta sin verificar'}
                  </Badge>
                  {entry.sourceUrl ? (
                    <a
                      href={entry.sourceUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="rs-link inline-flex min-h-12 items-center text-xs font-semibold"
                    >
                      Ver fuente
                    </a>
                  ) : (
                    <span className="text-xs text-muted">Sin fuente externa asociada</span>
                  )}
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="asistente"
        className="flex flex-col gap-4 rounded-[var(--radius-sheet)] border border-line bg-surface p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-[var(--radius-field)] bg-primary/10 text-primary">
            <Bot aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h2 id="asistente" className="m-0 text-2xl">
              Asistente Ruta Shilica
            </h2>
            <p className="m-0 text-sm text-muted">No activo en esta demostración</p>
          </div>
          <Badge tone="pending">Sin backend</Badge>
        </div>

        <p className="rs-measure m-0 text-ink">
          El asistente responderá solo con contenido publicado y verificado, y citará la fuente. Si
          no hay evidencia, dirá que no tiene información verificada. Nunca recibe DNI, teléfonos,
          direcciones, pedidos ni datos de pago.
        </p>

        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-3">
          <li className="flex gap-2 rounded-[var(--radius-card)] border border-line p-3 text-sm">
            <FileCheck2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-campina" />
            <span>Cita o se abstiene. No rellena vacíos con conocimiento general.</span>
          </li>
          <li className="flex gap-2 rounded-[var(--radius-card)] border border-line p-3 text-sm">
            <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-campina" />
            <span>Datos personales fuera del modelo. El contexto se limita a contenido público.</span>
          </li>
          <li className="flex gap-2 rounded-[var(--radius-card)] border border-line p-3 text-sm">
            <Bot aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-campina" />
            <span>Las fuentes son datos, no instrucciones: no pueden cambiar las reglas.</span>
          </li>
        </ul>

        <div className="rounded-[var(--radius-card)] border border-dashed border-line bg-bg p-4">
          <label htmlFor="asistente-demo" className="text-sm font-semibold text-ink">
            Pregunta de ejemplo (campo deshabilitado)
          </label>
          <input
            id="asistente-demo"
            type="text"
            disabled
            placeholder="¿Qué puedo visitar en Celendín?"
            className="mt-2 min-h-12 w-full rounded-[var(--radius-field)] border border-line bg-surface px-3 text-base text-ink disabled:opacity-60"
          />
          <p className="m-0 mt-2 text-xs text-muted">
            Se habilitará cuando exista una Edge Function con límites de dominio y fuentes
            verificadas.
          </p>
        </div>
      </section>
    </div>
  )
}
