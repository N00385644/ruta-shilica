import { z } from 'zod'

import type { Copla, CoplaDecision, CoplaReceipt, CoplaSubmission } from '@/features/coplero/domain/copla'
import type { CoplaRepository } from '@/features/coplero/domain/copla-repository'
import { env } from '@/lib/env'
import { getSupabaseClient } from '@/lib/supabase/client'

const coplaRowSchema = z.object({
  id: z.string().uuid(),
  body: z.string(),
  author_name: z.string().nullable(),
  submitted_at: z.string(),
  reviewed_at: z.string().nullable(),
})

const COPLA_SELECT = 'id, body, author_name, submitted_at, reviewed_at'
const DEMO_SUBMISSION_KEY = 'ruta-shilica:coplero:last-demo-submission'

function mapCopla(row: z.infer<typeof coplaRowSchema>): Copla {
  return {
    id: row.id,
    text: row.body,
    authorName: row.author_name,
    submittedAt: row.submitted_at,
    reviewedAt: row.reviewed_at,
  }
}

export class SupabaseCoplaRepository implements CoplaRepository {
  readonly mode = env.useSupabase ? 'connected' : 'demo'

  async listPublished(): Promise<Copla[]> {
    const supabase = getSupabaseClient()
    if (!supabase) return []

    const { data, error } = await supabase
      .from('coplas')
      .select(COPLA_SELECT)
      .eq('moderation_state', 'approved')
      .order('reviewed_at', { ascending: false })
      .limit(50)

    if (error) throw new Error(`No se pudieron cargar las coplas: ${error.message}`)
    return this.parseRows(data)
  }

  async listPending(): Promise<Copla[]> {
    const supabase = getSupabaseClient()
    if (!supabase) return []

    const { data, error } = await supabase
      .from('coplas')
      .select(COPLA_SELECT)
      .eq('moderation_state', 'pending')
      .order('submitted_at', { ascending: true })
      .limit(100)

    if (error) throw new Error(`No se pudo cargar la cola de coplas: ${error.message}`)
    return this.parseRows(data)
  }

  async submit(input: CoplaSubmission): Promise<CoplaReceipt> {
    if (!env.useSupabase) {
      if (!input.website) {
        window.localStorage.setItem(
          DEMO_SUBMISSION_KEY,
          JSON.stringify({
            text: input.text,
            authorName: input.authorName,
            savedAt: new Date().toISOString(),
          }),
        )
      }
      return 'local-demo'
    }

    const endpoint = `${env.supabaseUrl.replace(/\/+$/u, '')}/functions/v1/submit-copla`
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        apikey: env.supabaseAnonKey,
        Authorization: `Bearer ${env.supabaseAnonKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    })

    if (response.status === 429) {
      throw new Error('Alcanzaste el límite de envíos. Intenta de nuevo más tarde.')
    }
    if (!response.ok) {
      throw new Error('No se pudo enviar la copla. Inténtalo de nuevo cuando tengas conexión.')
    }

    return 'pending-review'
  }

  async moderate(id: string, decision: CoplaDecision): Promise<void> {
    const supabase = getSupabaseClient()
    if (!supabase) throw new Error('La moderación necesita una cuenta editorial y Supabase.')

    const { data, error } = await supabase
      .from('coplas')
      .update({ moderation_state: decision, reviewed_at: new Date().toISOString() })
      .eq('id', id)
      .eq('moderation_state', 'pending')
      .select('id')
      .single()

    if (error || !data) {
      throw new Error('No se pudo revisar la copla. Verifica tu sesión editorial y vuelve a intentar.')
    }
  }

  private parseRows(value: unknown): Copla[] {
    const parsed = z.array(coplaRowSchema).safeParse(value ?? [])
    if (!parsed.success) throw new Error('Las coplas recibidas no tienen el formato esperado.')
    return parsed.data.map(mapCopla)
  }
}
