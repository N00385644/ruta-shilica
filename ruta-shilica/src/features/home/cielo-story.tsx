import { ArrowRight } from 'lucide-react'
import { lazy, Suspense, use } from 'react'
import { Link } from 'react-router'

import { MiradorMotion } from '@/components/ui/mirador-motion-context'

// Three.js pesa: se carga aparte, después del primer pintado y solo si el
// visitante no pidió Data Saver.
const AndesScene = lazy(() => import('@/features/home/andes-scene'))

const MOMENTOS = [
  {
    key: 'dia',
    momento: 'Tarde',
    title: 'Azul profundo',
    text: 'El cielo del Edén se abre limpio sobre las columnas blancas del mirador.',
    src: '/images/cielo-timelapse-dia.webp',
    alt: 'El Cristo Redentor de Celendín bajo un cielo azul intenso con nubes blancas.',
    width: 1600,
    height: 900,
  },
  {
    key: 'atardecer',
    momento: 'Atardecer',
    title: 'Oro entre columnas',
    text: 'El sol se esconde detrás del mirador y tiñe las nubes de cobre y oro.',
    src: '/images/cielo-timelapse-atardecer.webp',
    alt: 'El sol se oculta detrás del mirador del Cristo Redentor y tiñe las nubes de dorado.',
    width: 1280,
    height: 720,
  },
  {
    key: 'noche',
    momento: 'Noche',
    title: 'Cielo estrellado',
    text: 'Cuando cae la noche, las estrellas se encienden sobre el Cristo iluminado.',
    src: '/images/cielo-timelapse-noche.webp',
    alt: 'El mirador del Cristo Redentor iluminado bajo un cielo nocturno lleno de estrellas.',
    width: 1280,
    height: 720,
  },
] as const

/**
 * Sección editorial del cielo celendino: relieve andino en Three.js de fondo
 * y tres momentos del timelapse del mirador. Los fotogramas provienen del
 * mismo video de portada.
 */
export function CieloStory() {
  const motion = use(MiradorMotion)
  const allowScene = Boolean(motion && !motion.saveData)

  return (
    <section aria-labelledby="cielo" className="rs-cielo">
      <div className="rs-cielo-sky" aria-hidden="true">
        {allowScene ? (
          <Suspense fallback={null}>
            <AndesScene className="rs-cielo-canvas" />
          </Suspense>
        ) : (
          <div className="rs-cielo-static" />
        )}
      </div>

      <div className="rs-container rs-cielo-inner">
        <h2 id="cielo" className="sr-only">El cielo sobre Celendín</h2>
        <ol className="rs-cielo-momentos">
          {MOMENTOS.map((momento, index) => (
            <li key={momento.key} className="rs-cielo-momento rs-reveal" style={{ '--paso': index } as React.CSSProperties}>
              <figure>
                <div className="rs-cielo-momento-media">
                  <img
                    src={momento.src}
                    alt={momento.alt}
                    width={momento.width}
                    height={momento.height}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="rs-cielo-momento-num" aria-hidden="true">
                    0{index + 1} · {momento.momento}
                  </span>
                  <strong>{momento.title}</strong>
                  <span>{momento.text}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>

        <div className="rs-cielo-foot">
          <p className="rs-cielo-credit">
            Fotogramas del timelapse del Mirador Cristo Redentor. Autoría por confirmar.
          </p>
          <Link to="/mapa" className="rs-home-textlink">
            Ver el mirador en el mapa <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
