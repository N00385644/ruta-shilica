import { useEffect } from 'react'
import { useLocation } from 'react-router'

const TITLES: readonly { readonly match: RegExp; readonly title: string }[] = [
  { match: /^\/$/, title: 'Ruta Shilica · El cielo azul del Edén' },
  { match: /^\/explorar/, title: 'Explorar · Ruta Shilica' },
  { match: /^\/lugares\//, title: 'Ficha de lugar · Ruta Shilica' },
  { match: /^\/mapa/, title: 'Mapa · Ruta Shilica' },
  { match: /^\/cultura/, title: 'Cultura y festividades · Ruta Shilica' },
  { match: /^\/negocios/, title: 'Negocios · Ruta Shilica' },
  { match: /^\/guia/, title: 'Guía Shilica' },
  { match: /^\/pedidos/, title: 'Mis pedidos · Ruta Shilica' },
  { match: /^\/perfil/, title: 'Mi perfil · Ruta Shilica' },
  { match: /^\/admin/, title: 'Revisión de contenido · Ruta Shilica' },
]

/** Titula la pestaña y vuelve arriba en cada navegación nueva. */
export function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    const found = TITLES.find((entry) => entry.match.test(pathname))
    document.title = found?.title ?? 'Ruta Shilica'

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [pathname])

  return null
}
