import { Link } from 'react-router'

import { Logo } from '@/components/ui/logo'
import { content } from '@/lib/content'
import { PHOTO_CREDITS } from '@/lib/photos'

const CURRENT_YEAR = new Date().getFullYear()

const COLUMNS = [
  {
    title: 'Descubre',
    links: [
      { to: '/explorar', label: 'Lugares' },
      { to: '/mapa', label: 'Mapa' },
      { to: '/cultura', label: 'Festividades' },
    ],
  },
  {
    title: 'Comunidad',
    links: [
      { to: '/negocios', label: 'Negocios' },
      { to: '/guia', label: 'Guía Shilica' },
      { to: '/perfil', label: 'Mi perfil' },
    ],
  },
] as const

export function Footer() {
  return (
    <footer className="border-t border-white/20 bg-brand-night pb-[calc(4rem+env(safe-area-inset-bottom))] text-toquilla md:pb-0">
      <div className="rs-container grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.85fr_0.9fr_1.15fr]">
        <div className="flex flex-col items-start gap-3">
          <Logo inverted />
          <p className="m-0 text-brand-mist">El cielo azul del Edén.</p>
        </div>

        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="m-0 font-semibold text-brand-gold-light">{column.title}</p>
            <ul className="m-0 list-none p-0">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-12 min-w-12 items-center text-toquilla hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="flex flex-col gap-3 text-sm text-brand-mist">
          <p className="m-0 font-semibold text-brand-gold-light">Información de la guía</p>
          <p className="m-0">{content.notice}</p>
          <p className="m-0">© {CURRENT_YEAR} Ruta Shilica</p>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="rs-container py-3">
          <details className="group">
            <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-toquilla">
              <span aria-hidden="true" className="text-lg text-brand-gold-light group-open:rotate-45">+</span>
              Créditos de fotografía y licencias
            </summary>
            <ul className="m-0 grid list-none gap-2 pb-3 text-xs text-brand-mist sm:grid-cols-2 lg:grid-cols-3">
              {PHOTO_CREDITS.map((photo) => (
                <li key={photo.slug} className="flex flex-wrap items-center gap-1">
                  <span className="font-semibold">{photo.author}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={photo.sourceUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-7 items-center rounded px-1 text-toquilla underline hover:bg-white/10"
                  >
                    Wikimedia Commons
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={photo.licenseUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-7 items-center rounded px-1 text-toquilla underline hover:bg-white/10"
                  >
                    {photo.license}
                  </a>
                </li>
              ))}
            </ul>
            <p className="m-0 pb-4 text-xs text-brand-mist/85">
              Las vistas referenciales y archivos locales de prototipo acompañan la ficha mientras se completan las tomas verificadas en campo.
            </p>
          </details>
        </div>
      </div>
    </footer>
  )
}
