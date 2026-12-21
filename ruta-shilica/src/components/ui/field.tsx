import { cx } from '@/lib/format'

interface FieldProps {
  readonly id: string
  readonly label: string
  readonly type?: 'text' | 'email'
  readonly value: string
  readonly onChange: (value: string) => void
  readonly error?: string | null
  readonly hint?: string
  readonly required?: boolean
  readonly autoComplete?: string
  readonly disabled?: boolean
}

export function Field({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  hint,
  required,
  autoComplete,
  disabled,
}: FieldProps) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required ? (
          <span className="ml-1 text-teja" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        disabled={disabled}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        onChange={(event) => onChange(event.target.value)}
        className={cx(
          'min-h-12 w-full rounded-[var(--radius-field)] border bg-surface px-3.5 py-2 text-base text-ink',
          error ? 'border-teja' : 'border-line',
        )}
      />
      {hint ? (
        <p id={`${id}-hint`} className="m-0 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="m-0 text-sm font-semibold text-teja">
          {error}
        </p>
      ) : null}
    </div>
  )
}
