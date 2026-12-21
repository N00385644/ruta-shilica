import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'

import { PlaceDetailPage } from '@/features/places/place-detail-page'
import { renderWithProviders } from '@/test/render'

function renderDetail(slug: string) {
  return renderWithProviders(
    <Routes>
      <Route path="/lugares/:slug" element={<PlaceDetailPage />} />
    </Routes>,
    { route: `/lugares/${slug}` },
  )
}

describe('detalle de una ficha', () => {
  it('declara que las coordenadas no están confirmadas', async () => {
    renderDetail('cascada-la-novia')

    expect(await screen.findByRole('heading', { level: 1, name: /Cascada La Novia/i })).toBeInTheDocument()
    expect(screen.getByText(/No confirmadas en campo/i)).toBeInTheDocument()
    expect(screen.getByText(/Riesgos y advertencias/i)).toBeInTheDocument()
  })

  it('guarda la ficha sin conexión y lo refleja en el botón', async () => {
    const user = userEvent.setup()
    renderDetail('cascada-la-novia')

    const saveButton = await screen.findByRole('button', { name: /Guardar sin conexión/i })
    await user.click(saveButton)

    expect(
      await screen.findByRole('button', { name: /Guardada sin conexión/i }),
    ).toBeInTheDocument()
  })

  it('muestra un estado vacío para un slug inexistente', async () => {
    renderDetail('no-existe')

    expect(
      await screen.findByRole('heading', { name: /no existe o no está publicada/i }),
    ).toBeInTheDocument()
  })

  it('permite navegar entre las fotos de la galería con el contador y botones', async () => {
    const user = userEvent.setup()
    renderDetail('plaza-mayor-iglesia-del-carmen')

    expect(await screen.findByText('Foto 1 de 7')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Fotografía siguiente' }))
    expect(screen.getByText('Foto 2 de 7')).toBeInTheDocument()
  })
})
