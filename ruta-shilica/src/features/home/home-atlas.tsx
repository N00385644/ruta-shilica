import { ArrowUpRight, Landmark, Layers, Mountain, Store } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'

import { AtmosphericShader } from '@/components/ui/atmospheric-shader'
import { MiradorPhoto } from '@/components/ui/mirador-photo'
import { ParticleTitle } from '@/components/ui/particle-title'
import { PhotoCredit } from '@/components/ui/photo-credit'
import { PHOTOS } from '@/lib/photos'

const SCENES = [
  {
    label: 'Paisaje',
    title: 'Mirador Cristo Redentor',
    description: 'El Cristo Redentor al frente, Celendín entre las laderas y las nubes sobre el valle.',
    photo: PHOTOS.cristo,
    preview: null,
    href: '/mapa',
    action: 'Abrir el mapa',
    icon: Mountain,
  },
  {
    label: 'Patrimonio',
    title: 'La iglesia del Carmen',
    description: 'Dos torres celestes frente a la Plaza Mayor, en el centro de Celendín.',
    photo: PHOTOS.catedral,
    preview: '/images/catedral-atlas.webp',
    href: '/explorar?categoria=patrimonio',
    action: 'Explorar patrimonio',
    icon: Landmark,
  },
  {
    label: 'Vida local',
    title: 'Las calles de Celendín',
    description: 'Balcones, techos de teja y mototaxis en una calle del centro.',
    photo: PHOTOS.calle,
    preview: '/images/calle-atlas.webp',
    href: '/negocios',
    action: 'Ver negocios locales',
    icon: Store,
  },
] as const

function allowScrollMotion() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return !connection?.saveData
}

export function HomeAtlas() {
  const [scrollMotion] = useState(allowScrollMotion)
  const [activeScene, setActiveScene] = useState(0)
  const [spread, setSpread] = useState(true)
  const scene = SCENES[activeScene]

  return (
    <section id="atlas" aria-labelledby="titulo-atlas" className="rs-atlas">
      <div className="rs-container rs-atlas-inner">
        <div className="rs-atlas-copy">
          <p className="rs-atlas-kicker">Atlas visual de Ruta Shilica</p>
          <h2 id="titulo-atlas" className="rs-home-title">
            <ParticleTitle tone="light" density="section">
              Celendín en capas
            </ParticleTitle>
          </h2>
          <p>Elige una vista para recorrer sus paisajes, su patrimonio y la vida de sus calles.</p>
          <div role="group" aria-label="Vistas de Celendín" className="rs-atlas-choices">
            {SCENES.map(({ label, icon: Icon }, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={activeScene === index}
                aria-controls="vista-atlas"
                onClick={() => setActiveScene(index)}
              >
                <Icon aria-hidden="true" className="size-4 shrink-0" /> {label}
              </button>
            ))}
          </div>
          <div id="vista-atlas" className="rs-atlas-info">
            <motion.div
              key={scene.label}
              aria-live="polite"
              aria-atomic="true"
              initial={{ opacity: 0.25, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            >
              <h3>{scene.title}</h3>
              <p>{scene.description}</p>
            </motion.div>
            <Link to={scene.href} className="rs-home-textlink">
              {scene.action} <ArrowUpRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
        </div>

        <figure className="rs-atlas-figure" data-motion={scrollMotion}>
          <div className="rs-atlas-stage" data-spread={spread}>
            <AtmosphericShader variant="atlas" />
            {scene.preview ? (
              <motion.div
                key={scene.preview}
                className="rs-atlas-stack"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.26, ease: [0.2, 0, 0, 1] }}
              >
                <div aria-hidden="true" className="rs-atlas-sheet rs-atlas-sheet-back" />
                <div aria-hidden="true" className="rs-atlas-sheet rs-atlas-sheet-middle" />
                <div className="rs-atlas-sheet rs-atlas-sheet-front">
                  <img
                    src={scene.preview}
                    alt={scene.photo.alt}
                    width={scene.photo.width}
                    height={scene.photo.height}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </motion.div>
            ) : (
              <>
                <MiradorPhoto mode="atlas" sizes="(max-width: 767px) 88vw, 580px" expanded={spread} />
                {spread && (
                  <ul aria-label="Capas del mirador" className="rs-atlas-layer-key">
                    <li>Cielo</li>
                    <li>Valle</li>
                    <li>Cristo Redentor</li>
                  </ul>
                )}
              </>
            )}
          </div>
          <figcaption>
            <PhotoCredit photo={scene.photo} />
            <button
              aria-pressed={spread}
              type="button"
              className="rs-atlas-toggle"
              onClick={() => setSpread((previous) => !previous)}
            >
              <Layers aria-hidden="true" className="size-4 shrink-0" /> Vista en capas
            </button>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
