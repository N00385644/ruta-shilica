import { cx } from '@/lib/format'

export type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger' | 'pending'

const TONES: Record<BadgeTone, string> = {
  neutral: 'bg-[#e8eff6]/95 text-[#143d6b] border-[#b6cce0]',
  info: 'bg-[#e1f1fb]/95 text-[#134274] border-[#8cc2e6]',
  success: 'bg-[#e3efe7]/95 text-[#23442e] border-[#9bc2a8]',
  warning: 'bg-[#f6e8c3]/95 text-[#5a3f0a] border-[#d2aa52]',
  danger: 'bg-[#f8e4de]/95 text-[#75321e] border-[#d99d8a]',
  pending: 'bg-[#efe6d3]/95 text-[#4e3f21] border-[#cbb68b]',
}

interface BadgeProps {
  readonly tone?: BadgeTone
  readonly className?: string
  readonly children: React.ReactNode
}

export function Badge({ tone = 'neutral', className, children }: BadgeProps) {
  return (
    <span
      className={cx(
        'rs-badge inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold leading-tight',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
