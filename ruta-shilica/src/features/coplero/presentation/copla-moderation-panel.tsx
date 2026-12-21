import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, X } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { DemoNotice } from '@/components/ui/demo-notice'
import { EmptyState } from '@/components/ui/empty-state'
import type { CoplaDecision } from '@/features/coplero/domain/copla'
import type { CoplaService } from '@/features/coplero/application/copla-service'

interface CoplaModerationPanelProps {
  readonly service: CoplaService
}

export function CoplaModerationPanel({ service }: CoplaModerationPanelProps) {
  const queryClient = useQueryClient()
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const pending = useQuery({
    queryKey: ['coplas', 'pending'],
    queryFn: () => service.listPending(),
    enabled: service.mode === 'connected',
  })
  const moderation = useMutation({
    mutationFn: ({ id, decision }: { readonly id: string; readonly decision: CoplaDecision }) =>
      service.moderate(id, decision),
    onSuccess: async () => {
      setStatusMessage('La copla fue revisada.')
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['coplas', 'pending'] }),
        queryClient.invalidateQueries({ queryKey: ['coplas', 'published'] }),
      ])
    },
  })

  return (
    <section aria-labelledby="coplas-pendientes" className="flex flex-col gap-4">
      <div>
        <p className="rs-eyebrow m-0">Equipo editorial</p>
        <h2 id="coplas-pendientes" className="m-0 mt-2 text-2xl">
          Coplas pendientes
        </h2>
        <p className="m-0 mt-1 text-sm text-muted">
          Esta cola requiere una sesión con rol editor o admin.
        </p>
      </div>

      {service.mode === 'demo' ? (
        <DemoNotice>
          Conecta Supabase para recibir y moderar envíos. No hay coplas compartidas en modo demo.
        </DemoNotice>
      ) : pending.isPending ? (
        <p role="status" className="m-0 text-muted">
          Cargando coplas pendientes…
        </p>
      ) : pending.isError ? (
        <p role="alert" className="m-0 text-teja">
          No se pudo cargar la cola. Comprueba tu sesión editorial y vuelve a intentar.
        </p>
      ) : pending.data.length === 0 ? (
        <EmptyState
          icon={Check}
          title="No hay coplas pendientes"
          description="Los nuevos envíos aparecerán aquí para que el equipo los revise."
        />
      ) : (
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {pending.data.map((copla) => (
            <li
              key={copla.id}
              className="rounded-[var(--radius-card)] border border-line bg-surface p-5"
            >
              <blockquote className="m-0 whitespace-pre-line text-ink">{copla.text}</blockquote>
              <p className="m-0 mt-3 text-sm text-muted">
                Firma: {copla.authorName || 'Anónima'}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  type="button"
                  disabled={moderation.isPending}
                  onClick={() => moderation.mutate({ id: copla.id, decision: 'approved' })}
                >
                  <Check aria-hidden="true" className="size-4" />
                  Publicar
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  disabled={moderation.isPending}
                  onClick={() => moderation.mutate({ id: copla.id, decision: 'rejected' })}
                >
                  <X aria-hidden="true" className="size-4" />
                  Rechazar
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {moderation.isError ? (
        <p role="alert" className="m-0 text-sm text-teja">
          {moderation.error.message}
        </p>
      ) : null}
      {statusMessage ? (
        <p role="status" className="m-0 text-sm text-muted">
          {statusMessage}
        </p>
      ) : null}
    </section>
  )
}
