import { cx } from '@/lib/format'
import type { Photo } from '@/lib/photos'

import { PhotoCredit } from './photo-credit'

interface DocumentaryPhotoCardProps {
  readonly photo: Photo
  readonly className?: string
  readonly imageClassName?: string
}

export function DocumentaryPhotoCard({
  photo,
  className,
  imageClassName,
}: DocumentaryPhotoCardProps) {
  return (
    <figure
      className={cx(
        'm-0 overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface',
        className,
      )}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
        className={cx('block w-full object-cover', imageClassName)}
      />
      <figcaption className="flex flex-col gap-1.5 p-3">
        <p className="m-0 text-sm text-ink">{photo.caption}</p>
        <PhotoCredit photo={photo} tone="light" />
      </figcaption>
    </figure>
  )
}
