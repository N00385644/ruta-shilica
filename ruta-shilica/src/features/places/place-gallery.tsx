import { ArrowUpRight, Camera, ChevronLeft, ChevronRight, Clapperboard, FileText } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

import { PhotoCredit } from '@/components/ui/photo-credit'
import { DestinationPhoto } from '@/features/places/destination-photo'
import type { Photo } from '@/lib/photos'
import type { VisualReference } from '@/lib/visual-references'

export function PlaceGallery({
  photos,
  references,
}: {
  readonly photos: readonly Photo[]
  readonly references: readonly VisualReference[]
}) {
  const [active, setActive] = useState(0)
  const photo = photos[active]
  const hasVisual = Boolean(photo || references.some((reference) => reference.type !== 'source'))

  function selectPrevious() {
    setActive((current) => (current - 1 + photos.length) % photos.length)
  }

  function selectNext() {
    setActive((current) => (current + 1) % photos.length)
  }

  return (
    <section aria-labelledby="fotos" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="fotos" className="m-0 text-2xl sm:text-3xl">Fotos y referencias visuales</h2>
        {photos.length > 1 && (
          <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-ink">
            Foto {active + 1} de {photos.length}
          </span>
        )}
      </div>

      {photo && (
        <>
          <figure id="foto-activa" className="m-0 overflow-hidden rounded-[var(--radius-sheet)] border border-line bg-surface shadow-[var(--shadow-card)]">
            <div className="relative aspect-[4/3] overflow-hidden bg-brand-night sm:aspect-video">
              <motion.div
                key={photo.slug}
                initial={{ opacity: 0.45, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                className="relative size-full"
              >
                <DestinationPhoto key={photo.slug} photo={photo} detail />
              </motion.div>
            </div>
            <figcaption aria-live="polite" className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
              <div className="flex flex-col gap-1">
                <p className="m-0 font-semibold text-brand-blue">{photo.caption}</p>
                <PhotoCredit photo={photo} tone="light" />
                {!photo.documental && (
                  <p className="m-0 text-xs text-muted">
                    Vista referencial del atractivo; consulta los enlaces de abajo para ver fotografías documentales verificadas en campo.
                  </p>
                )}
              </div>
              {photos.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Fotografía anterior"
                    onClick={selectPrevious}
                    className="grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-bg text-primary transition-colors hover:bg-primary hover:text-primary-ink"
                  >
                    <ChevronLeft aria-hidden="true" className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Fotografía siguiente"
                    onClick={selectNext}
                    className="grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-bg text-primary transition-colors hover:bg-primary hover:text-primary-ink"
                  >
                    <ChevronRight aria-hidden="true" className="size-5" />
                  </button>
                </div>
              )}
            </figcaption>
          </figure>

          {photos.length > 1 && (
            <ul className="m-0 flex list-none gap-2.5 overflow-x-auto px-1 pb-2 pt-1" aria-label="Elegir fotografía">
              {photos.map((option, index) => (
                <li key={option.slug} className="shrink-0">
                  <button
                    type="button"
                    aria-label={option.caption}
                    aria-pressed={active === index}
                    aria-controls="foto-activa"
                    onClick={() => setActive(index)}
                    className="block h-16 w-24 cursor-pointer overflow-hidden rounded-xl border-2 border-transparent p-0.5 transition-all aria-pressed:border-primary aria-pressed:ring-2 aria-pressed:ring-primary/25 hover:border-paja sm:h-20 sm:w-28"
                  >
                    <img
                      src={option.thumbnail ?? option.src}
                      alt=""
                      width={option.width}
                      height={option.height}
                      decoding="async"
                      className="size-full rounded-lg object-cover"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {!hasVisual && <p className="m-0 text-muted">Las fotografías de este sitio aún están por confirmar.</p>}

      {references.length > 0 && (
        <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
          {references.map((reference) => {
            const Icon = { video: Clapperboard, photos: Camera, source: FileText }[reference.type]

            return (
              <li key={reference.url}>
                <a
                  href={reference.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex h-full min-h-12 items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2.5 text-brand-blue hover:bg-cielo/15"
                >
                  <Icon aria-hidden="true" className="size-5 shrink-0" />
                  <span className="flex-1">
                    <span className="block font-semibold leading-tight">{reference.title}</span>
                    <span className="block text-sm text-muted">{reference.publisher}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
