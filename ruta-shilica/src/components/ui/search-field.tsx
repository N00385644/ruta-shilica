import { Search } from 'lucide-react'

interface SearchFieldProps {
  readonly id: string
  readonly label: string
  readonly value: string
  readonly onChange: (value: string) => void
  readonly placeholder?: string
  readonly hint?: string
}

export function SearchField({
  id,
  label,
  value,
  onChange,
  placeholder = 'Buscar por nombre o tema',
  hint,
}: SearchFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted"
        />
        <input
          id={id}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="min-h-12 w-full rounded-[var(--radius-field)] border border-line bg-surface py-2 pl-11 pr-3 text-base text-ink placeholder:text-muted/80"
        />
      </div>
      {hint ? (
        <p className="m-0 text-xs text-muted" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  )
}
