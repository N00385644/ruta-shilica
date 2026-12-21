import { describe, expect, it } from 'vitest'

import { emailSchema, firstError, loginSchema, searchSchema } from '@/lib/validation'

describe('validación de correo', () => {
  it('acepta un correo normal y recorta espacios', () => {
    const parsed = emailSchema.safeParse('  persona@ejemplo.pe ')
    expect(parsed.success).toBe(true)
    if (parsed.success) expect(parsed.data).toBe('persona@ejemplo.pe')
  })

  it('rechaza un correo vacío con mensaje propio', () => {
    const parsed = emailSchema.safeParse('')
    expect(parsed.success).toBe(false)
    expect(firstError(parsed)).toBe('Escribe tu correo.')
  })

  it('rechaza un correo mal formado', () => {
    expect(emailSchema.safeParse('sin-arroba').success).toBe(false)
  })

  it('valida el formulario de acceso', () => {
    expect(loginSchema.safeParse({ email: 'a@b.pe' }).success).toBe(true)
    expect(loginSchema.safeParse({}).success).toBe(false)
  })
})

describe('validación de búsqueda', () => {
  it('limita la longitud para no enviar consultas abusivas', () => {
    expect(searchSchema.safeParse('a'.repeat(81)).success).toBe(false)
    expect(searchSchema.safeParse('cascada').success).toBe(true)
  })
})
