import { Pause, Play } from 'lucide-react'
import { useId, useState } from 'react'

import { usePhotoMotion } from '@/components/ui/use-photo-motion'
import { PHOTOS } from '@/lib/photos'

const PHOTO = PHOTOS.cristo
const SOURCES = [768, 1280, 1920]
  .map((width) => `/images/cristo-redentor-${width}.webp ${width}w`)
  .join(', ')

// Contornos en las coordenadas de la fotografía. Se reutilizan en los dos modos del atlas.
const VALLEY = 'M0 204 L21 211 43 214 56 220 81 220 105 226 136 226 146 228 160 225 179 225 206 220 232 220 251 220 278 224 303 223 328 225 349 224 370 231 387 243 409 256 431 259 450 255 473 263 495 272 520 274 545 276 571 284 590 285 610 292 625 292 644 297 661 302 677 302 698 308 724 310 751 314 782 312 811 317 842 319 874 315 900 311 V507 H0Z'
const MONUMENT = 'M776 77 L779 75.8 786 76 792 77.6 802 78.5 810 76.8 818 75.6 822.5 76.8 Q821.3 70.8 822 64 Q824 59 831 58 Q838 56.6 842.5 60.2 Q846 63.7 847.5 70.6 L850.8 78.4 852.6 81.2 856.6 83.7 Q861.8 87.6 862 93.3 Q862 103 857.8 114.5 Q857.4 124 857 133 Q856.3 148 854.2 157 L852.3 165 852 210 872 214 900 222 V507 H709 L694 482 677 459 669 425 674 406 676 378 696 374 699 365 700 306 700 259 703 253 719 242 738 229 740 203 743 201 753 202 781 196 787 197 789 212 797 209 797 206 802 206 806 209 822 207 820 177 817 175 817.2 108 Q817 104 813 102 L803.5 96.6 798.5 97.4 Q795 95.3 791.5 91 L786.9 84.2 780.5 83 778 81.2Z'
const OPENINGS = 'M749 280 L770 267 775 265 775 312 754 319 749 321Z M783 266 L809 259 810 296 783 290Z M834 261 L861 263 860 367 835 365Z M877 266 L889 268 889 366 878 367Z'

interface MiradorPhotoProps {
  readonly mode: 'cover' | 'card' | 'atlas' | 'detail'
  readonly sizes: string
  readonly expanded?: boolean
  readonly priority?: boolean
  readonly showToggle?: boolean
}

function MovingSky({ sample }: { readonly sample: string }) {
  return (
    <>
      <use href={sample} className="rs-mirador-cloud" />
      <use href={sample} className="rs-mirador-cloud rs-mirador-cloud-follow" />
    </>
  )
}

export function MiradorPhoto({
  mode,
  sizes,
  expanded = false,
  priority = false,
  showToggle = true,
}: MiradorPhotoProps) {
  const id = useId()
  const illustrationId = `${id}-photo`
  const motion = usePhotoMotion()
  const [source, setSource] = useState<string>()

  const canPlay = Boolean(source && motion.enabled)
  const action = motion.playing ? 'Pausar nubes' : 'Reproducir nubes'
  const Icon = motion.playing ? Pause : Play
  const separated = expanded && Boolean(source)

  return (
    <div
      ref={motion.viewport}
      className={`rs-mirador rs-mirador--${mode}`}
      data-expanded={separated}
      data-clouds={canPlay}
      data-running={canPlay && motion.running}
    >
      <div className="rs-mirador-viewport">
        <div className="rs-mirador-art">
          <picture>
            <source type="image/webp" srcSet={SOURCES} sizes={sizes} />
            <img
              src={PHOTO.src}
              alt={PHOTO.alt}
              width={PHOTO.width}
              height={PHOTO.height}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : undefined}
              decoding="async"
              onLoad={({ currentTarget }) => setSource(currentTarget.currentSrc || currentTarget.src)}
              onError={() => setSource(undefined)}
            />
          </picture>
          {source && (canPlay || separated) && (
            <svg className="rs-mirador-layers" viewBox="0 0 900 507" aria-hidden="true" focusable="false">
              <defs>
                <image id={illustrationId} href={source} width="900" height="507" />
                <path id={`${id}-valley`} d={VALLEY} />
                <path id={`${id}-monument`} d={MONUMENT} />
                <mask id={`${id}-visible-sky`} maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="507">
                  <rect width="900" height="507" fill="white" />
                  <use href={`#${id}-valley`} fill="black" stroke="black" strokeWidth="4" />
                  <use href={`#${id}-monument`} fill="black" stroke="black" strokeWidth="0.6" />
                </mask>
                <mask id={`${id}-terrain`} maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="507">
                  <use href={`#${id}-valley`} fill="white" />
                  <use href={`#${id}-monument`} fill="black" />
                </mask>
                <clipPath id={`${id}-foreground`}>
                  <path d={`${MONUMENT} ${OPENINGS}`} clipRule="evenodd" />
                </clipPath>
                <clipPath id={`${id}-sky-card`}>
                  <rect width="900" height="322" rx="13" />
                </clipPath>
                <g id={`${id}-sky-sample`}>
                  <svg x="-148" y="-28" width="1196" height="355" viewBox="0 0 765 203" preserveAspectRatio="none" overflow="hidden">
                    <use href={`#${illustrationId}`} />
                  </svg>
                </g>
              </defs>

              {canPlay && (
                <g className="rs-mirador-weather" mask={`url(#${id}-visible-sky)`}>
                  <MovingSky sample={`#${id}-sky-sample`} />
                </g>
              )}

              {mode === 'atlas' && (
                <g className="rs-mirador-planes">
                  <g className="rs-mirador-plane rs-mirador-plane-sky">
                    <g clipPath={`url(#${id}-sky-card)`}>
                      <use href={`#${id}-sky-sample`} />
                      <MovingSky sample={`#${id}-sky-sample`} />
                    </g>
                    <rect width="900" height="322" rx="13" className="rs-mirador-sky-outline" />
                  </g>
                  <g className="rs-mirador-plane rs-mirador-plane-valley">
                    <use href={`#${illustrationId}`} mask={`url(#${id}-terrain)`} />
                  </g>
                  <g className="rs-mirador-plane rs-mirador-plane-foreground">
                    <use href={`#${illustrationId}`} clipPath={`url(#${id}-foreground)`} />
                  </g>
                </g>
              )}
            </svg>
          )}
        </div>
      </div>
      {canPlay && showToggle && (
        <button
          type="button"
          className="rs-mirador-toggle"
          aria-label={action}
          title={action}
          onClick={motion.toggle}
        >
          <Icon aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  )
}
