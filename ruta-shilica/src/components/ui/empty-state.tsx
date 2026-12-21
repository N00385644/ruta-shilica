import type { LucideIcon } from 'lucide-react'

import { cx } from '@/lib/format'

interface EmptyStateProps {
  readonly icon?: LucideIcon
  readonly title: string
  readonly description: string
  readonly action?: React.ReactNode
  readonly className?: string
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cx(
        'flex flex-col items-center gap-3 rounded-[var(--radius-card)] border border-dashed border-line bg-surface/70 px-6 py-12 text-center',
        className,
      )}
    >
      {Icon ? <Icon aria-hidden="true" className="size-10 text-muted" /> : null}
      <h2 className="m-0 text-xl text-primary">{title}</h2>
      <p className="rs-measure m-0 text-sm text-muted">{description}</p>
      {action ? <div className="pt-2">{action}</div> : null}
    </div>
  )
}
