import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { PhotoCredit } from '@/components/ui/photo-credit'
import { PHOTOS } from '@/lib/photos'

const PASOS = [
  {
    n: '01',
    title: 'Mira el cielo',
    text: 'El mirador del Cristo Redentor explica por qué a Celendín le dicen el cielo azul del Edén.',
    to: '/mapa',
    action: 'Abrir el mapa',
  },
  {
    n: '02',
    title: 'Camina la plaza',
    text: 'La iglesia del Carmen, los balcones de madera y las calles del centro, ficha por ficha.',
    to: '/explorar?categoria=patrimonio',
    action: 'Ver patrimonio',
  },
  {
    n: '03',
    title: 'Celebra el año',
    text: 'Las fiestas y temporadas que marcan el calendario de la provincia.',
    to: '/cultura',
    action: 'Ver el calendario',
  },
  {
    n: '04',
    title: 'Lleva tu copla',
    text: 'Comparte una copla sin crear cuenta y suma tu voz a El Coplero.',
    to: '/el-coplero',
    action: 'Escribir mi copla',
  },
] as const

const FOTO = PHOTOS.plazaIglesia

/**
 * Relato de la ruta en cuatro pasos: foto editorial fija a la izquierda y
 * una línea de tiempo que se revela con el scroll a la derecha.
 */
export function RutaStory() {
  return (
    <section aria-labelledby="ruta" className="rs-ruta">
      <div className="rs-container rs-ruta-inner">
        <div className="rs-ruta-media">
          <figure className="rs-ruta-figura">
            <div className="rs-ruta-figura-marco">
              <img
                src={FOTO.src}
                alt={FOTO.alt}
                width={FOTO.width}
                height={FOTO.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>
              <PhotoCredit photo={FOTO} tone="light" />
            </figcaption>
          </figure>
        </div>

        <div className="rs-ruta-copy">
          <p className="rs-ruta-kicker">Ruta Shilica</p>
          <h2 id="ruta" className="rs-home-title rs-reveal">
            Cuatro maneras de mirar Celendín.
          </h2>
          <p className="rs-ruta-lead rs-reveal">
            Una guía breve para entrar a la provincia: primero el cielo, después la plaza, luego la
            fiesta y, al final, la copla.
          </p>

          <ol className="rs-ruta-pasos">
            {PASOS.map((paso) => (
              <li key={paso.n} className="rs-ruta-paso rs-reveal">
                <span className="rs-ruta-paso-n" aria-hidden="true">
                  {paso.n}
                </span>
                <div className="rs-ruta-paso-copy">
                  <h3>{paso.title}</h3>
                  <p>{paso.text}</p>
                </div>
                <Link to={paso.to} className="rs-ruta-paso-link">
                  <span>{paso.action}</span>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
