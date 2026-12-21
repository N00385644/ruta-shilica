import { z } from 'zod'

/**
 * Validación de datos que cruzan un borde (formularios, URL, API).
 * Nada de esto autoriza nada: la autorización real vive en RLS.
 */

export const emailSchema = z
  .string()
  .trim()
  .min(1, 'Escribe tu correo.')
  .email('Ese correo no parece válido.')

export const searchSchema = z
  .string()
  .trim()
  .max(80, 'La búsqueda es demasiado larga.')

export const loginSchema = z.object({
  email: emailSchema,
})

export type LoginInput = z.infer<typeof loginSchema>

/** Devuelve el primer mensaje de error legible o `null` si es válido. */
export function firstError(result: z.ZodSafeParseResult<unknown>): string | null {
  if (result.success) return null
  return result.error.issues[0]?.message ?? 'Revisa el dato ingresado.'
}
