import { cx } from '@/lib/format'
import type { Photo } from '@/lib/photos'

interface PhotoCreditProps {
  readonly photo: Photo
  readonly tone?: 'light' | 'dark'
  readonly className?: string
}

/**
 * Crédito visible de una fotografía o etiqueta honesta de ilustración.
 * Las licencias CC BY-SA exigen autor, licencia y enlace; las ilustraciones
 * conceptuales generadas por IA o tomas con autoría por confirmar se declaran
 * explícitamente y nunca fingen ser fotografía documental verificada.
 */
export function PhotoCredit({ photo, tone = 'dark', className }: PhotoCreditProps) {
  if (photo.kind === 'ia' || !photo.documental) {
    return (
      <p
        className={cx(
          'm-0 flex flex-wrap items-center gap-x-1 gap-y-0.5 text-[0.72rem] leading-tight',
          tone === 'dark' ? 'text-toquilla/90' : 'text-muted',
          className,
        )}
      >
        <span>Vista referencial</span>
      </p>
    )
  }

  if (!photo.sourceUrl || !photo.licenseUrl) {
    return (
      <p
        className={cx(
          'm-0 flex flex-wrap items-center gap-x-1 gap-y-0.5 text-[0.72rem] leading-tight',
          tone === 'dark' ? 'text-toquilla/90' : 'text-muted',
          className,
        )}
      >
        <span>{photo.author}</span>
      </p>
    )
  }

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
