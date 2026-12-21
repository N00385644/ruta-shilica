import { useMutation, useQuery } from '@tanstack/react-query'
import { Feather, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import { DemoNotice } from '@/components/ui/demo-notice'
import { EmptyState } from '@/components/ui/empty-state'
import { PageHeader } from '@/components/ui/page-header'
import type { CoplaService } from '@/features/coplero/application/copla-service'
import { coplaSubmissionSchema } from '@/features/coplero/domain/copla'
import { SelectedCarnivalCoplas } from '@/features/coplero/presentation/selected-carnival-coplas'

interface CopleroPageProps {
  readonly service: CoplaService
}

function messageFromError(error: unknown): string {
  return error instanceof Error ? error.message : 'No se pudo enviar la copla.'
}

export function CopleroPage({ service }: CopleroPageProps) {
  const [text, setText] = useState('')
  const [authorName, setAuthorName] = useState('')
  const [website, setWebsite] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [localDraft, setLocalDraft] = useState<{ readonly text: string; readonly author: string } | null>(null)

  const published = useQuery({
    queryKey: ['coplas', 'published'],
    queryFn: () => service.listPublished(),
  })
  const submission = useMutation({
    mutationFn: (input: unknown) => service.submit(input),
  })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)
    setStatusMessage(null)

    const parsed = coplaSubmissionSchema.safeParse({ text, authorName, website })
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? 'Revisa la copla antes de enviarla.')
      return
    }

    try {
      const receipt = await submission.mutateAsync(parsed.data)
      if (receipt === 'local-demo') {
        setLocalDraft({
          text: parsed.data.text,
          author: parsed.data.authorName || 'Anónima',
        })
      }
      setText('')
      setAuthorName('')
      setWebsite('')
      setStatusMessage(
        receipt === 'local-demo'
          ? 'Guardada solo en este navegador para probar el formulario; no se envió ni se publicará.'
          : 'Recibimos tu copla. Quedará pendiente de revisión antes de aparecer aquí.',
      )
    } catch (error) {
      setFormError(messageFromError(error))
    }
  }

  return (
    <div className="rs-container flex flex-col gap-8 py-8">
      <PageHeader
        eyebrow="Comunidad y tradición oral"
        folio="06 / El Coplero"
        title="El Coplero"
        description="Comparte una copla sin crear una cuenta. Puedes firmarla con un seudónimo o dejarla anónima."
      />

      {service.mode === 'demo' ? (
        <DemoNotice>
          Modo demo: los envíos se guardan solo en este navegador. Para compartirlos con la comunidad,
          el equipo debe conectar Supabase.
        </DemoNotice>
      ) : (
        <div className="flex items-start gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-4">
          <Feather aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
          <p className="m-0 text-sm text-muted">
            Las coplas se publican después de una revisión. No escribas datos personales ni
            información de contacto. Para limitar el spam, se permite un máximo de tres envíos por
            hora desde la misma conexión.
          </p>
        </div>
      )}

      <div className="rs-coplero-layout">
        <section
          aria-labelledby="enviar-copla"
          className="rs-coplero-form-panel flex flex-col gap-4 rounded-[var(--radius-sheet)] bg-brand-blue p-5 text-toquilla sm:p-7"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-gold text-brand-night">
              <Feather aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 id="enviar-copla" className="m-0 text-2xl text-toquilla">
                Deja tu copla
              </h2>
              <p className="m-0 text-sm text-brand-mist">Hasta 400 caracteres</p>
            </div>
          </div>

          <form className="flex flex-col gap-4" noValidate onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="copla-texto" className="text-sm font-semibold text-toquilla">
                Tu copla
              </label>
              <textarea
                id="copla-texto"
                required
                rows={6}
                maxLength={400}
                value={text}
                aria-invalid={Boolean(formError)}
                aria-describedby="copla-ayuda copla-conteo"
                onChange={(event) => setText(event.target.value)}
                className="rs-copla-textarea w-full rounded-[var(--radius-field)] border border-line bg-surface px-3.5 py-3 text-base text-ink"
              />
              <div className="flex items-start justify-between gap-3 text-xs text-brand-mist">
                <p id="copla-ayuda" className="m-0">
                  Escribe con respeto; el equipo revisará el texto antes de publicarlo.
                </p>
                <span id="copla-conteo" aria-live="polite" className="shrink-0">
                  {text.length}/400
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="copla-firma" className="text-sm font-semibold text-toquilla">
                Seudónimo (opcional)
              </label>
              <input
                id="copla-firma"
                type="text"
                maxLength={32}
                autoComplete="nickname"
                value={authorName}
                onChange={(event) => setAuthorName(event.target.value)}
                className="min-h-12 w-full rounded-[var(--radius-field)] border border-line bg-surface px-3.5 py-2 text-base text-ink"
              />
              <p className="m-0 text-xs text-brand-mist">
                No hace falta usar tu nombre real y no pedimos correo ni teléfono.
              </p>
            </div>

            <div className="rs-copla-honeypot" aria-hidden="true">
              <label htmlFor="copla-sitio">Deja este campo vacío</label>
              <input
                id="copla-sitio"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>

            {formError ? (
              <p role="alert" className="m-0 text-sm font-semibold text-brand-gold-light">
                {formError}
              </p>
            ) : null}
            {statusMessage ? (
              <p role="status" className="m-0 text-sm font-semibold text-toquilla">
                {statusMessage}
              </p>
            ) : null}

            {localDraft ? (
              <figure className="m-0 rounded-[var(--radius-field)] border border-brand-gold/40 bg-brand-night/70 p-3.5 text-toquilla">
                <p className="m-0 text-xs font-semibold text-brand-gold-light">
                  Borrador guardado en este navegador
                </p>
                <blockquote className="m-0 mt-1.5 whitespace-pre-line font-display text-base">
                  {localDraft.text}
                </blockquote>
                <figcaption className="mt-1.5 text-xs text-brand-mist">
                  {localDraft.author}
                </figcaption>
              </figure>
            ) : null}

            <Button
              type="submit"
              variant="gold"
              size="lg"
              disabled={submission.isPending}
              className="w-full"
            >
              <Send aria-hidden="true" className="size-4" />
              {submission.isPending ? 'Enviando…' : 'Enviar copla'}
            </Button>
          </form>
        </section>

        <section aria-labelledby="coplas-publicadas" className="flex flex-col gap-4">
          <div>
            <p className="rs-eyebrow m-0">Voces de la comunidad</p>
            <h2 id="coplas-publicadas" className="m-0 mt-2 text-2xl sm:text-3xl">
              Coplas publicadas
            </h2>
          </div>

          <SelectedCarnivalCoplas />

          {published.isPending ? (
            <p role="status" className="m-0 text-muted">
              Cargando coplas…
            </p>
          ) : published.isError ? (
            <p role="alert" className="m-0 text-muted">
              No se pudieron cargar las coplas. Vuelve a intentarlo más tarde.
            </p>
          ) : published.data.length === 0 ? (
            <EmptyState
              icon={Feather}
              title="Todavía no hay coplas publicadas"
              description="Las coplas aparecen aquí cuando el equipo termina de revisarlas. Puedes enviar la primera."
              className="items-start text-left"
            />
          ) : (
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {published.data.map((copla) => (
                <li key={copla.id}>
                  <figure className="rs-copla-paper m-0 rounded-[var(--radius-card)] bg-surface p-5">
                    <blockquote className="m-0 whitespace-pre-line font-display text-lg leading-relaxed text-ink">
                      {copla.text}
                    </blockquote>
                    <figcaption className="mt-4 text-sm font-semibold text-muted">
                      {copla.authorName || 'Anónima'}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
