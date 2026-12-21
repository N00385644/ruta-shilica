import { Compass } from 'lucide-react'

import { LinkButton } from '@/components/ui/button'
import { EmptyState } from '@/components/ui/empty-state'

export function NotFoundPage() {
  return (
    <div className="rs-container py-16">
      <EmptyState
        icon={Compass}
        title="Esta ruta no existe"
        description="El enlace puede estar mal escrito o la página se movió. Vuelve al inicio o explora el inventario de lugares."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <LinkButton to="/">Ir al inicio</LinkButton>
            <LinkButton to="/explorar" variant="secondary">
              Explorar lugares
            </LinkButton>
          </div>
        }
      />
    </div>
  )
}
