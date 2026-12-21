import { Link } from 'react-router'

import { cx } from '@/lib/format'

interface LogoProps {
  readonly className?: string
  readonly inverted?: boolean
}

export function Logo({ className, inverted = false }: LogoProps) {
  return (
    <Link
      to="/"
      className={cx(
        'inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-[var(--radius-field)]',
        inverted ? 'text-toquilla' : 'text-brand-ink',
        className,
      )}
    >
      <img
        src={inverted ? '/logo-ruta-shilica-invertido.svg' : '/logo-ruta-shilica.svg'}
        alt=""
        width={58}
        height={36}
        className="h-auto w-12 shrink-0 min-[400px]:w-[3.625rem]"
        decoding="async"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.375rem] font-semibold tracking-[-0.045em] min-[400px]:text-[1.6rem]">
          Ruta Shilica
        </span>
        <span className="mt-1 text-[0.65rem] font-semibold tracking-[0.09em]">
          Celendín · Cajamarca
        </span>
      </span>
    </Link>
  )
}
