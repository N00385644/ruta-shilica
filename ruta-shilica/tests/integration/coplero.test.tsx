import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'

import { CopleroRoute } from '@/features/coplero'
import { renderWithProviders } from '@/test/render'

describe('El Coplero', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('permite enviar una copla sin cuenta y aclara que el modo demo es local', async () => {
    const user = userEvent.setup()
    renderWithProviders(<CopleroRoute />)

    expect(await screen.findByRole('heading', { name: 'El Coplero' })).toBeInTheDocument()
    expect(screen.getByLabelText('Tu copla')).toBeInTheDocument()
    expect(screen.getByLabelText('Seudónimo (opcional)')).toBeInTheDocument()
    expect(screen.getByText(/solo en este navegador/i)).toBeInTheDocument()

    await user.type(
      screen.getByLabelText('Tu copla'),
      'Por los caminos del valle\ncanta la tarde al pasar.',
    )
    await user.click(screen.getByRole('button', { name: 'Enviar copla' }))

    expect(await screen.findByText(/no se envió ni se publicará/i)).toHaveAttribute('role', 'status')
    expect(screen.getByText('Borrador guardado en este navegador')).toBeInTheDocument()
    expect(screen.getByText(/Por los caminos del valle/)).toBeInTheDocument()
    expect(window.localStorage.getItem('ruta-shilica:coplero:last-demo-submission')).toContain(
      'Por los caminos del valle',
    )
  })

  it('no acepta una copla demasiado corta', async () => {
    const user = userEvent.setup()
    renderWithProviders(<CopleroRoute />)

    await user.type(screen.getByLabelText('Tu copla'), 'Sol')
    await user.click(screen.getByRole('button', { name: 'Enviar copla' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/al menos 10 caracteres/i)
    expect(window.localStorage.getItem('ruta-shilica:coplero:last-demo-submission')).toBeNull()
  })

  it('no presenta coplas de demostración como contenido publicado', async () => {
    renderWithProviders(<CopleroRoute />)

    expect(
      await screen.findByRole('heading', { name: 'Todavía no hay coplas publicadas' }),
    ).toBeInTheDocument()
  })

  it('incluye una selección de coplas del documento dentro del apartado existente', async () => {
    renderWithProviders(<CopleroRoute />)

    const published = await screen.findByRole('region', { name: 'Coplas publicadas' })
    expect(published).toContainElement(screen.getByText('Coplas cajamarquinas'))
    expect(published).toContainElement(screen.getByText(/Qué bonito es el carnaval/))
    expect(published).toContainElement(screen.getByText(/De Cajamarca soy, señores/))
    expect(screen.queryByText(/En Jelij tiende la tarde/)).not.toBeInTheDocument()
  })
})
