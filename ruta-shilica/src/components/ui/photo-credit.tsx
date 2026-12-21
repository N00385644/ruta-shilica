import { cx } from '@/lib/format'
import type { Photo } from '@/lib/photos'

interface PhotoCreditProps {
  readonly photo: Photo
  readonly tone?: 'light' | 'dark'
  readonly className?: string
}

/**
 * Crédito visible de una fotografía. La licencia CC BY-SA exige autor,
 * licencia y enlace; se muestra junto a la imagen y no solo en metadatos.
 */
export function PhotoCredit({ photo, tone = 'dark', className }: PhotoCreditProps) {
  return (
    <p
      className={cx(
        'm-0 flex flex-wrap items-center gap-x-1 gap-y-0.5 text-[0.75rem] leading-tight',
        tone === 'dark' ? 'text-toquilla/95' : 'text-muted',
        className,
      )}
    >
      <span className="inline-flex items-center gap-0.5">
        Foto:
        <a
          href={photo.sourceUrl}
          target="_blank"
          rel="noreferrer noopener"
          className={cx(
            'inline-flex min-h-7 min-w-7 items-center justify-center rounded px-1 text-inherit underline decoration-1 underline-offset-2 transition-colors',
            tone === 'dark' ? 'hover:bg-white/15' : 'hover:bg-primary/10',
          )}
        >
          {photo.author}
        </a>
      </span>
      <span aria-hidden="true">·</span>
      <a
        href={photo.licenseUrl}
        target="_blank"
        rel="noreferrer noopener"
        className={cx(
          'inline-flex min-h-7 min-w-7 items-center justify-center rounded px-1 underline decoration-1 underline-offset-2 transition-colors',
          tone === 'dark' ? 'text-toquilla hover:bg-white/15' : 'text-primary hover:bg-primary/10',
        )}
      >
        {photo.license}
      </a>
    </p>
  )
}
