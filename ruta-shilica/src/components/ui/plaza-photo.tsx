import { PHOTOS } from '@/lib/photos'

export function PlazaPhoto({ priority = false }: { readonly priority?: boolean }) {
  const photo = PHOTOS.catedral

  return (
    <div className="rs-plaza-photo absolute inset-0 size-full">
      <picture className="block size-full">
        <source type="image/webp" srcSet="/images/catedral-atlas.webp" />
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          className="block size-full object-cover"
        />
      </picture>
    </div>
  )
}
