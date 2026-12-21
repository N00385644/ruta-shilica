import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { HomePage } from '@/features/home/home-page'
import { renderWithProviders } from '@/test/render'

describe('página de inicio', () => {
  it('presenta la marca y el aviso de contenido demo', async () => {
    renderWithProviders(<HomePage />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /cielo azul/i }),
    ).toBeInTheDocument()

    const notice = screen.getByRole('note')
    const heading = screen.getByRole('heading', { level: 1, name: /cielo azul/i })
    expect(notice).toHaveTextContent(/Contenido de demostración sin verificar/i)
    expect(
      notice.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(screen.getByRole('link', { name: /Explorar todos los destinos/i })).toHaveAttribute(
      'href',
      '/explorar',
    )
    expect(screen.getByRole('searchbox', { name: 'Busca un lugar o tema' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Buscar' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /El Coplero/i })).toHaveAttribute(
      'href',
      '/el-coplero',
    )
  })

  it('muestra fichas en preparación sin presentarlas como verificadas', async () => {
    renderWithProviders(<HomePage />)

    await screen.findByRole('heading', { level: 3, name: /Plaza Mayor/i })
    expect(screen.queryByText('Verificado en campo')).not.toBeInTheDocument()

    const badges = await screen.findAllByText('Sin verificar')
    expect(badges.length).toBeGreaterThan(0)
  })

  it('cambia la vista del atlas y permite plegar las capas con el teclado', async () => {
    const user = userEvent.setup()
    renderWithProviders(<HomePage />)

    const patrimonio = screen.getByRole('button', { name: 'Patrimonio' })
    patrimonio.focus()
    await user.keyboard('{Enter}')

    expect(patrimonio).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('heading', { name: 'La iglesia del Carmen' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explorar patrimonio' })).toHaveAttribute(
      'href',
      '/explorar?categoria=patrimonio',
    )

    const capas = screen.getByRole('button', { name: 'Vista en capas' })
    expect(capas).toHaveAttribute('aria-pressed', 'true')
    capas.focus()
    await user.keyboard(' ')
    expect(capas).toHaveAttribute('aria-pressed', 'false')
    expect(capas).toHaveFocus()
  })
})
