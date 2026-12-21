import { Bookmark, LogIn, ShieldCheck, Trash2 } from 'lucide-react'
import { useState } from 'react'

import { useSeasonTheme } from '@/app/use-season-theme'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DemoNotice } from '@/components/ui/demo-notice'
import { EmptyState } from '@/components/ui/empty-state'
import { Field } from '@/components/ui/field'
import { PageHeader } from '@/components/ui/page-header'
import { SEASONAL_THEMES } from '@/data/demo-content'
import { env } from '@/lib/env'
import { content } from '@/lib/content'
import { formatDate } from '@/lib/format'
import { useSavedPlaces } from '@/lib/hooks/use-saved-places'
import { getSupabaseClient } from '@/lib/supabase/client'
import type { SeasonThemeId } from '@/lib/types'
import { emailSchema, firstError } from '@/lib/validation'

export function ProfilePage() {
  const { places, loading, remove } = useSavedPlaces()
  const { activeTheme, preview, setPreview } = useSeasonTheme()

  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [sending, setSending] = useState(false)

  const supabase = getSupabaseClient()

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault()
    setStatus(null)

    const parsed = emailSchema.safeParse(email)
    if (!parsed.success) {
      setError(firstError(parsed))
      return
    }

    setError(null)

    if (!supabase) {
      setStatus(
        'El acceso con correo necesita Supabase configurado. Copia .env.example a .env.local, añade la URL y la clave anon, y vuelve a iniciar la app.',
      )
      return
    }

    setSending(true)
    const { error: authError } = await supabase.auth.signInWithOtp({
      email: parsed.data,
      options: { emailRedirectTo: `${window.location.origin}/perfil` },
    })
    setSending(false)

    setStatus(
      authError
        ? `No se pudo enviar el enlace: ${authError.message}`
        : 'Revisa tu correo. El enlace de acceso caduca y solo sirve una vez.',
    )
  }

  return (
    <div className="rs-container flex flex-col gap-8 py-8">
      <PageHeader
        eyebrow="Tu espacio en Ruta Shilica"
        folio="05 / Perfil"
        title="Mi perfil"
        description="Tus fichas guardadas, la apariencia de la app y el acceso a tu cuenta."
      />

      <DemoNotice>{content.notice}</DemoNotice>

      <div className="grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="cuenta" className="flex flex-col gap-4">
          <h2 id="cuenta" className="m-0 text-2xl">
            Cuenta
          </h2>

          <div className="rs-card flex flex-col gap-4 p-5">
            {supabase ? (
              <form onSubmit={handleLogin} className="flex flex-col gap-4" noValidate>
                <Field
                  id="correo-acceso"
                  label="Correo electrónico"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  error={error}
                  hint="Te enviamos un enlace de un solo uso. No usamos contraseñas."
                  autoComplete="email"
                  required
                />
                <Button type="submit" disabled={sending}>
                  <LogIn aria-hidden="true" className="size-5" />
                  {sending ? 'Enviando…' : 'Enviar enlace de acceso'}
                </Button>
                {status ? (
                  <p role="status" className="m-0 text-sm text-muted">
                    {status}
                  </p>
                ) : null}
              </form>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <Badge tone="pending">Backend no configurado</Badge>
                  <Badge tone="neutral">Modo demo</Badge>
                </div>
                <p className="m-0 text-sm text-muted">
                  El acceso con correo (enlace mágico) se activa al conectar Supabase. No hay
                  contraseñas guardadas en el navegador.
                </p>
                <Field
                  id="correo-demo"
                  label="Correo electrónico"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  hint="Campo de demostración: no se envía nada."
                  autoComplete="email"
                  disabled
                />
              </>
            )}
          </div>

          <div className="flex gap-3 rounded-[var(--radius-card)] border border-line p-4">
            <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-campina" />
            <p className="m-0 text-sm text-muted">
              Tu DNI, teléfono, dirección y pedidos no se envían al asistente de IA. Las políticas
              de acceso (RLS) se aplican en el servidor, no en esta pantalla.
            </p>
          </div>
        </section>

        <section aria-labelledby="apariencia" className="flex flex-col gap-4">
          <h2 id="apariencia" className="m-0 text-2xl">
            Apariencia
          </h2>
          <div className="rs-card flex flex-col gap-3 p-5">
            <p className="m-0 text-sm text-muted">
              Tema activo por fecha: <strong className="text-ink">{activeTheme}</strong>. La vista
              previa es local y no cambia el tema para otras personas.
            </p>
            <div className="flex flex-col gap-2">
              <label htmlFor="tema-preview" className="text-sm font-semibold text-ink">
                Vista previa de tema
              </label>
              <select
                id="tema-preview"
                value={preview ?? ''}
                onChange={(event) => setPreview((event.target.value || null) as SeasonThemeId | null)}
                className="min-h-12 w-full rounded-[var(--radius-field)] border border-line bg-surface px-3 text-base text-ink"
              >
                <option value="">Automático (según la fecha)</option>
                {SEASONAL_THEMES.map((theme) => (
                  <option key={theme.id} value={theme.id}>
                    {theme.label}
                  </option>
                ))}
              </select>
            </div>
            <p className="m-0 text-xs text-muted">
              Los temas solo cambian color y patrón. No alteran el contraste ni la navegación.
            </p>
          </div>
        </section>
      </div>

      <section aria-labelledby="guardadas" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="guardadas" className="m-0 text-2xl">
            Fichas guardadas sin conexión
          </h2>
          <Badge tone="info">{places.length} en este dispositivo</Badge>
        </div>

        {loading ? (
          <p role="status" className="m-0 text-sm text-muted">
            Leyendo el almacenamiento local…
          </p>
        ) : places.length === 0 ? (
          <EmptyState
            icon={Bookmark}
            title="Todavía no guardaste fichas"
            description="Abre una ficha y pulsa “Guardar sin conexión”. Se guarda el texto, no las teselas del mapa."
          />
        ) : (
          <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
            {places.map((place) => (
              <li
                key={place.slug}
                className="flex items-start justify-between gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-4"
              >
                <div>
                  <p className="m-0 font-semibold text-ink">{place.title}</p>
                  <p className="m-0 mt-1 text-xs text-muted">
                    Guardada el {formatDate(place.savedAt)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`Eliminar ${place.title} del almacenamiento local`}
                  onClick={() => void remove(place.slug)}
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                </Button>
              </li>
            ))}
          </ul>
        )}

        <p className="m-0 text-xs text-muted">
          {env.demoMode
            ? 'Los datos viven solo en IndexedDB de este navegador. Borrar los datos del sitio los elimina.'
            : 'Las fichas guardadas se almacenan en este dispositivo; la cuenta no las sincroniza todavía.'}
        </p>
      </section>
    </div>
  )
}
