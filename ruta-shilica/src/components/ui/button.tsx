import { Link } from 'react-router'

import { cx } from '@/lib/format'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'gold'
export type ButtonSize = 'sm' | 'md' | 'lg'

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-field)] font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-ink hover:brightness-110 active:brightness-95',
  secondary:
    'bg-surface text-primary border border-primary/35 hover:bg-cielo/15 active:bg-cielo/25',
  ghost: 'bg-transparent text-primary hover:bg-primary/10 active:bg-primary/15',
  danger: 'bg-teja text-white hover:brightness-110 active:brightness-95',
  gold: 'bg-brand-gold text-brand-night hover:bg-brand-gold-light active:brightness-95',
}

/** Todos los tamaños cumplen el objetivo táctil mínimo de 48 px (`DESIGN-SYSTEM.md`). */
const SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-12 px-4 text-sm',
  md: 'min-h-12 px-5 text-base',
  lg: 'min-h-14 px-6 text-base',
}

function buttonStyles(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  extra?: string,
): string {
  return cx(BASE, VARIANTS[variant], SIZES[size], extra)
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant
  readonly size?: ButtonSize
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonStyles(variant, size, className)} {...props} />
}

interface LinkButtonProps {
  readonly to: string
  readonly variant?: ButtonVariant
  readonly size?: ButtonSize
  readonly className?: string
  readonly children: React.ReactNode
}

export function LinkButton({
  to,
  variant = 'primary',
  size = 'md',
  className,
  children,
}: LinkButtonProps) {
  return (
    <Link to={to} className={buttonStyles(variant, size, className)}>
      {children}
    </Link>
  )
}
