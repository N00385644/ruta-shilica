import { cx } from '@/lib/format'

export function Skeleton({ className }: { readonly className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx('animate-pulse rounded-[var(--radius-card)] bg-paja/25', className)}
    />
  )
}

/** Anuncio para lectores de pantalla mientras se carga contenido. */
export function LoadingAnnouncement({ label = 'Cargando contenido' }: { readonly label?: string }) {
  return (
    <p role="status" className="sr-only">
      {label}
    </p>
  )
}
