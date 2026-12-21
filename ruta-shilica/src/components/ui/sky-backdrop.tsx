/**
 * Cielo azul del Edén como fondo de la aplicación.
 * Solo decora: es decorativo, `aria-hidden`, está fijo detrás del contenido y
 * no captura eventos. Las nubes se detienen con `prefers-reduced-motion`.
 */
export function SkyBackdrop() {
  return (
    <div className="rs-sky-backdrop" aria-hidden="true">
      <span className="rs-sky-sun" />
      <span className="rs-cloud rs-cloud-a" />
      <span className="rs-cloud rs-cloud-b" />
      <span className="rs-cloud rs-cloud-c" />
      <span className="rs-cloud rs-cloud-d" />
    </div>
  )
}
