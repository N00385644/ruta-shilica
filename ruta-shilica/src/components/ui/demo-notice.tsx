import { Info } from 'lucide-react'

import { cx } from '@/lib/format'

interface DemoNoticeProps {
  readonly children: React.ReactNode
  readonly className?: string
}

/**
 * Aviso obligatorio de contenido demo.
 * No es decorativo: la regla del proyecto es que ningún dato sin verificar
 * se presente como real.
 */
export function DemoNotice({ children, className }: DemoNoticeProps) {
  return (
    <div
      role="note"
      className={cx(
        'flex items-center gap-2.5 rounded-[var(--radius-field)] border border-paja/80 bg-[#efe7d6] px-3.5 py-2 text-xs font-medium text-[#3e3118] sm:text-sm',
        className,
      )}
    >
      <Info aria-hidden="true" className="size-4 shrink-0 text-[#6b4e14]" />
      <p className="m-0 leading-snug">{children}</p>
    </div>
  )
}
