import { cx } from '@/lib/format'

export function Card({
  as: Tag = 'article',
  className,
  children,
}: {
  readonly as?: 'article' | 'div' | 'section' | 'li'
  readonly className?: string
  readonly children: React.ReactNode
}) {
  return <Tag className={cx('rs-card overflow-hidden', className)}>{children}</Tag>
}

export function CardBody({ className, children }: { readonly className?: string; readonly children: React.ReactNode }) {
  return <div className={cx('p-4 sm:p-5', className)}>{children}</div>
}
