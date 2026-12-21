import { WifiOff } from 'lucide-react'

import { useOnline } from '@/lib/hooks/use-online'

/**
 * Aviso de red. No bloquea la app: las fichas guardadas siguen disponibles.
 * La PWA no promete mapas completos sin conexión.
 */
export function OfflineBanner() {
  const online = useOnline()

  if (online) return null

  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 bg-chocolate px-4 py-2 text-sm font-semibold text-toquilla"
    >
      <WifiOff aria-hidden="true" className="size-4 shrink-0" />
      <span>
        Sin conexión. Puedes leer las fichas que guardaste; los mapas y el contenido nuevo no se
        actualizarán.
      </span>
    </div>
  )
}
