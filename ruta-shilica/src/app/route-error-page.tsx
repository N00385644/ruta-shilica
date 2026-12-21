import { AlertTriangle } from 'lucide-react'
import { isRouteErrorResponse, useRouteError } from 'react-router'

import { LinkButton } from '@/components/ui/button'

export function RouteErrorPage() {
  const error = useRouteError()

  const message = isRouteErrorResponse(error)
    ? `${error.status} · ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Error inesperado.'

  return (
    <main className="rs-container flex flex-col items-center gap-4 py-20 text-center">
      <AlertTriangle aria-hidden="true" className="size-10 text-teja" />
      <h1 className="m-0 text-3xl">Algo se rompió</h1>
      <p className="rs-measure m-0 text-muted">
        La aplicación no pudo mostrar esta pantalla. No se perdió ningún dato guardado en tu
        dispositivo.
      </p>
      <p className="m-0 text-xs text-muted">{message}</p>
      <LinkButton to="/">Volver al inicio</LinkButton>
    </main>
  )
}
