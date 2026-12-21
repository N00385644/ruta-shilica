import { z } from 'zod'

export const coplaSubmissionSchema = z.object({
  text: z
    .string()
    .trim()
    .min(10, 'Escribe al menos 10 caracteres.')
    .max(400, 'La copla no puede superar los 400 caracteres.'),
  authorName: z
    .string()
    .trim()
    .max(32, 'El seudónimo no puede superar los 32 caracteres.')
    .optional()
    .nullable()
    .transform((value) => value || null),
  website: z.string().max(200).default(''),
})

export type CoplaSubmission = z.infer<typeof coplaSubmissionSchema>
export type CoplaDecision = 'approved' | 'rejected'
export type CoplaReceipt = 'pending-review' | 'local-demo'

export interface Copla {
  readonly id: string
  readonly text: string
  readonly authorName: string | null
  readonly submittedAt: string
  readonly reviewedAt: string | null
}
