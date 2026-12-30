import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router'

import { DestinationPhoto } from '@/features/places/destination-photo'
import { PlaceArt } from '@/components/ui/place-art'
import { PhotoCredit } from '@/components/ui/photo-credit'
import { VerificationBadge } from '@/components/ui/status-badge'
import { categoryName, districtName } from '@/lib/labels'
import { truncate } from '@/lib/format'
import { photoForPlace } from '@/lib/photos'
import type { Category, District, Place } from '@/lib/types'

interface FeatureStoryProps {
  readonly place: Place
  readonly categories?: readonly Category[]
  readonly districts?: readonly District[]
  readonly index?: string
}

/**
 * Ficha destacada de portada: apertura de revista, foto grande a la izquierda
 * y texto de entrada a la derecha. Solo usa foto si corresponde al lugar.
 */
export function FeatureStory({ place, categories, districts, index = '01' }: FeatureStoryProps) {
  const photo = photoForPlace(place.slug)

  return (
    <article className="rs-feature-story group relative">
      <div className="relative min-h-[16rem] overflow-hidden bg-toquilla sm:min-h-[20rem]">
        {photo ? (
          <DestinationPhoto photo={photo} />
        ) : (
          <PlaceArt categorySlug={place.categorySlug} seed={place.slug} className="size-full" />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081f2d]/90 via-[#081f2d]/18 to-[#081f2d]/32"
        />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3 sm:p-4">
          <span className="rs-chip-light">{categoryName(place.categorySlug, categories)}</span>
          <VerificationBadge status={place.verificationStatus} />
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-4">
          <p className="m-0 flex items-center gap-1.5 text-xs font-semibold text-toquilla">
            <MapPin aria-hidden="true" className="size-3.5" />
            {districtName(place.districtSlug, districts)}
          </p>
          {photo ? (
            photo.kind === 'ia' || !photo.documental ? (
              <span className="rounded-full bg-toquilla/90 px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#4b3f24]">
                Vista referencial
              </span>
            ) : (
              <PhotoCredit photo={photo} className="justify-end text-right" />
            )
          ) : (
            <span className="rounded-full bg-toquilla/90 px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#4b3f24]">
              Vista referencial
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 p-5 sm:p-7">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <p className="rs-eyebrow m-0">Ficha destacada</p>
            <span className="rs-index text-5xl" aria-hidden="true">
              {index}
            </span>
          </div>

          <h3 className="m-0 text-2xl leading-[1.05] sm:text-[1.9rem]">
            <Link
              to={`/lugares/${place.slug}`}
              className="rounded-sm text-primary no-underline after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-none"
            >
              {place.title}
            </Link>
          </h3>

          <p className="m-0 text-sm leading-relaxed text-muted sm:text-base">
            {truncate(place.summary, 180)}
          </p>
        </div>

        <p className="m-0 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-teja">
          Leer la ficha completa
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </p>
      </div>
    </article>
  )
}
