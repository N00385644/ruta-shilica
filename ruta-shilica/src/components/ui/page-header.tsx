import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

import { cx } from '@/lib/format'

interface PageHeaderProps {
  readonly title: string
  readonly description?: string
  readonly backTo?: { readonly to: string; readonly label: string }
  /** Línea superior: sección o contexto de la página. */
  readonly eyebrow?: string
  /** Número de sección tipo revista, por ejemplo “02 / Cultura”. */
  readonly folio?: string
  readonly children?: React.ReactNode
  readonly className?: string
}

/**
 * Cabecera editorial compartida por las páginas interiores.
 * Mantiene el lenguaje de la portada: filete de color, folio y titular Fraunces.
 */
export function PageHeader({
  title,
  description,
  backTo,
  eyebrow = 'Ruta Shilica · Celendín',
  folio,
  children,
  className,
}: PageHeaderProps) {
  return (
    <header className={cx('rs-masthead relative', className)}>
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        {backTo ? (
          <Link
            to={backTo.to}
            className="inline-flex min-h-12 w-fit items-center gap-1.5 rounded-lg px-2 -ml-2 text-sm font-semibold text-primary hover:bg-primary/8"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {backTo.label}
          </Link>
        ) : (
          <p className="rs-eyebrow m-0">{eyebrow}</p>
        )}
        {folio ? (
          <span className="rs-folio">{folio}</span>
        ) : (
          <span className="rs-folio" aria-hidden="true">
            Celendín · Perú
          </span>
        )}
      </div>

      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
        <div className="flex max-w-3xl flex-col gap-3">
          <h1 className="rs-page-title m-0">{title}</h1>
          {description ? (
            <p className="rs-measure m-0 text-base text-muted sm:text-lg">{description}</p>
          ) : null}
          {children}
        </div>
      </div>
    </header>
  )
}
