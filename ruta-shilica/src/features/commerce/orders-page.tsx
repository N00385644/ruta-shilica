import { PackageCheck, ReceiptText, ShieldCheck, Truck } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { DemoNotice } from '@/components/ui/demo-notice'
import { EmptyState } from '@/components/ui/empty-state'
import { LinkButton } from '@/components/ui/button'
import { PageHeader } from '@/components/ui/page-header'
import { content } from '@/lib/content'

const FLOW = [
  {
    icon: ReceiptText,
    title: 'Pedido creado',
    text: 'El pedido queda registrado en el servidor con sus ítems y total. Nada se cobra en el cliente.',
  },
  {
    icon: ShieldCheck,
    title: 'Pago por confirmar',
    text: 'Una captura de Yape o Plin es solo evidencia pendiente. Un administrador la revisa; la captura no marca la orden como pagada.',
  },
  {
    icon: Truck,
    title: 'Preparación y reparto',
    text: 'El negocio prepara el pedido y se asigna un repartidor. El estado lo cambia el servidor, no la app.',
  },
  {
    icon: PackageCheck,
    title: 'Entrega con PIN',
    text: 'El PIN de un solo uso se genera y valida en el servidor, se guarda como hash y tiene límite de intentos.',
  },
] as const

export function OrdersPage() {
  return (
    <div className="rs-container flex flex-col gap-8 py-8">
      <PageHeader
        title="Mis pedidos"
        description="El piloto de comercio todavía no está abierto. Esta pantalla explica cómo funcionará; no hay pedidos reales."
      />

      <DemoNotice>{content.notice}</DemoNotice>

      <EmptyState
        icon={ReceiptText}
        title="No tienes pedidos"
        description="El comercio se habilitará cuando existan negocios verificados, pagos conciliados y entrega con PIN probada de extremo a extremo."
        action={<LinkButton to="/negocios" variant="secondary">Ver el directorio</LinkButton>}
      />

      <section aria-labelledby="limites" className="flex flex-col gap-4">
        <h2 id="limites" className="m-0 text-2xl">
          Límites del piloto
        </h2>
        <div className="flex flex-wrap gap-3">
          <Badge tone="info">Compra máxima: S/ 80</Badge>
          <Badge tone="info">Peso máximo: 10 kg</Badge>
          <Badge tone="warning">Sin medicamentos con receta</Badge>
          <Badge tone="warning">Cobertura por confirmar</Badge>
        </div>
        <p className="m-0 max-w-2xl text-sm text-muted">
          Son hipótesis del plan, no precios ni condiciones vigentes. La cobertura, las tarifas y
          los tiempos se publicarán solo después de validarlos en campo.
        </p>
      </section>

      <section aria-labelledby="flujo" className="flex flex-col gap-4">
        <h2 id="flujo" className="m-0 text-2xl">
          Cómo se moverá un pedido
        </h2>
        <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
          {FLOW.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="rs-card flex gap-3 p-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-field)] bg-primary/10 text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="m-0 text-base">
                  {index + 1}. {title}
                </h3>
                <p className="m-0 mt-1 text-sm text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
