import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { ExplorePage } from '@/features/places/explore-page'
import { renderWithProviders } from '@/test/render'

describe('explorar lugares', () => {
  it('filtra por texto y anuncia cuántas fichas quedan', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ExplorePage />)

    expect(await screen.findByText(/fichas encontradas/i)).toBeInTheDocument()

    await user.type(screen.getByLabelText('Buscar'), 'cascada')

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Cascada La Novia/i })).toBeInTheDocument()
    })
    expect(screen.queryByRole('heading', { name: /Plaza Mayor/i })).not.toBeInTheDocument()
  })

  it('muestra un estado vacío honesto sin coincidencias', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ExplorePage />)

    await user.type(await screen.findByLabelText('Buscar'), 'catedral de lima')

    expect(
      await screen.findByRole('heading', { name: /Sin resultados con estos filtros/i }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /Limpiar filtros/i }).length).toBeGreaterThan(0)
  })

  it('permite limpiar los filtros y recuperar el listado', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ExplorePage />)

    await user.type(await screen.findByLabelText('Buscar'), 'catedral de lima')
    await screen.findByRole('heading', { name: /Sin resultados/i })

    await user.click(screen.getAllByRole('button', { name: /Limpiar filtros/i })[0]!)

    expect(
      await screen.findByRole('heading', { name: /Plaza Mayor/i }),
    ).toBeInTheDocument()
  })

  it('filtra con un clic desde los atajos de categoría', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ExplorePage />)

    const miradorButton = await screen.findByRole('button', { name: 'Mirador' })
    await user.click(miradorButton)

    expect(miradorButton).toHaveAttribute('aria-pressed', 'true')
    expect(await screen.findByRole('heading', { name: /Cerro Jelij/i })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /Cascada La Novia/i })).not.toBeInTheDocument()
  })
})
