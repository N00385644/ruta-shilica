import { ArrowUpRight, Camera, MapPin } from 'lucide-react'
import { Link } from 'react-router'

import { DestinationPhoto } from '@/features/places/destination-photo'
import { PlaceArt } from '@/components/ui/place-art'
import { PhotoCredit } from '@/components/ui/photo-credit'
import { VerificationBadge } from '@/components/ui/status-badge'
import { categoryName, districtName } from '@/lib/labels'
import { truncate } from '@/lib/format'
import { photoForPlace } from '@/lib/photos'
import { visualReferencesForPlace } from '@/lib/visual-references'
import type { Category, District, Place } from '@/lib/types'

interface PlaceCardProps {
  readonly place: Place
  readonly categories?: readonly Category[]
  readonly districts?: readonly District[]
}

export function PlaceCard({ place, categories, districts }: PlaceCardProps) {
  const photo = photoForPlace(place.slug)
  const visual = visualReferencesForPlace(place.slug).find((reference) => reference.type !== 'source')

  return (
    <article className="rs-place-card group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-raised)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-toquilla">
        {photo ? (
          <DestinationPhoto photo={photo} />
        ) : (
          <PlaceArt categorySlug={place.categorySlug} seed={place.slug} className="size-full" />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e2f55]/85 via-[#0e2f55]/10 to-transparent"
        />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
          <span className="rs-chip-light">{categoryName(place.categorySlug, categories)}</span>
          <VerificationBadge status={place.verificationStatus} />
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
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

      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <h3 className="m-0 text-xl leading-tight">
          <Link
            to={`/lugares/${place.slug}`}
            className="rounded-sm text-primary no-underline after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-none"
          >
            {place.title}
          </Link>
        </h3>

        <p className="m-0 flex-1 text-sm leading-relaxed text-muted">
          {truncate(place.summary, 130)}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
            {photo?.documental ? 'Ver el lugar y sus fotos' : 'Leer la ficha'}
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </span>
          {(!photo || !photo.documental) && visual && (
            <a
              href={visual.url}
              target="_blank"
              rel="noreferrer noopener"
              className="relative z-10 inline-flex min-h-12 items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4"
            >
              <Camera aria-hidden="true" className="size-4" /> Fotos de referencia
              <span className="sr-only"> de {place.title} en {visual.publisher}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
