import { MiradorPhoto } from '@/components/ui/mirador-photo'
import { PlazaPhoto } from '@/components/ui/plaza-photo'
import { PHOTOS, type Photo } from '@/lib/photos'

export function DestinationPhoto({
  photo,
  detail = false,
}: {
  readonly photo: Photo
  readonly detail?: boolean
}) {
  if (photo.slug === PHOTOS.cristo.slug) {
    return (
      <MiradorPhoto
        mode={detail ? 'detail' : 'card'}
        sizes={detail ? '(max-width: 767px) 96vw, 1000px' : '(max-width: 639px) 94vw, 620px'}
        showToggle={detail}
      />
    )
  }

  if (photo.slug === PHOTOS.catedral.slug) return <PlazaPhoto />

  return (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      decoding="async"
      className={
        detail && photo.documental && photo.height > photo.width
          ? 'absolute inset-0 size-full object-contain'
          : 'absolute inset-0 size-full object-cover'
      }
    />
  )
}
