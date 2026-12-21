import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const ROUTES = [
  { path: '/', heading: /cielo azul/i },
  { path: '/explorar', heading: /explorar/i },
  { path: '/lugares/cascada-la-novia', heading: /cascada la novia/i },
  { path: '/mapa', heading: /mapa de la provincia/i },
  { path: '/cultura', heading: /cultura y festividades/i },
  { path: '/negocios', heading: /negocios/i },
  { path: '/guia', heading: /guía shilica/i },
  { path: '/pedidos', heading: /mis pedidos/i },
  { path: '/perfil', heading: /mi perfil/i },
  { path: '/el-coplero', heading: /el coplero/i },
  { path: '/admin', heading: /revisión de contenido/i },
] as const

test.describe('recorrido principal', () => {
  for (const route of ROUTES) {
    test(`carga ${route.path} sin errores de consola`, async ({ page }) => {
      const errors: string[] = []
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text())
      })

      await page.goto(route.path)
      await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible()
      expect(errors).toEqual([])
    })
  }

  test('separar y pausar las capas del mirador funciona en todo el sitio', async ({ page }) => {
    await page.goto('/')
    const portada = page.locator('.rs-timelapse')
    await expect(portada).toHaveAttribute('data-mode', 'video')
    await expect(portada).toHaveAttribute('data-running', 'true')
    await expect(portada.locator('video')).toHaveCount(1)
    await expect(page.getByRole('button', { name: 'Pausar portada' })).toBeVisible()

    const atlas = page.locator('#atlas')
    const mirador = atlas.locator('.rs-mirador')
    await mirador.getByRole('button', { name: 'Pausar nubes' }).click()
    await expect(portada).toHaveAttribute('data-running', 'false')
    await expect(page.getByRole('button', { name: 'Reproducir portada' })).toBeVisible()
    await expect(atlas.getByRole('list', { name: 'Capas del mirador' })).toBeVisible()
    await expect(mirador).toHaveAttribute('data-expanded', 'true')
    await expect(mirador.getByRole('button', { name: 'Reproducir nubes' })).toBeVisible()
    await atlas.getByRole('button', { name: 'Vista en capas' }).click()
    await expect(mirador).toHaveAttribute('data-expanded', 'false')
    await expect(atlas.getByRole('list', { name: 'Capas del mirador' })).toHaveCount(0)

    await mirador.getByRole('button', { name: 'Reproducir nubes' }).click()
    await expect(mirador).toHaveAttribute('data-running', 'true')
    await portada.scrollIntoViewIfNeeded()
    await expect(portada).toHaveAttribute('data-running', 'true')

    await page.emulateMedia({ reducedMotion: 'reduce' })
    await expect(mirador.getByRole('button', { name: 'Pausar nubes' })).toBeHidden()
    await expect(mirador.locator('.rs-mirador-cloud').first()).toHaveCSS('animation-name', 'none')
    await expect(portada).toHaveAttribute('data-mode', 'poster')
    await expect(portada.locator('video')).toHaveCount(0)
    await expect(page.getByRole('button', { name: /^(Pausar|Reproducir) portada$/ })).toHaveCount(0)
  })

  test('Explorar ofrece referencias y una galería navegable de la Plaza Mayor', async ({ page }) => {
    await page.goto('/explorar')
    const portada = page.locator('main header .rs-plaza-photo')
    await expect(portada.getByRole('img')).toHaveAttribute('src', '/images/catedral.jpg')
    await expect(portada.locator('.rs-walker')).toHaveCount(0)

    await expect(page.getByRole('link', { name: /Fotos de referencia de Cascada La Novia en Destino Cajamarca/i }))
      .toHaveAttribute('href', 'https://destino.regioncajamarca.gob.pe/atractivo/1')
    await page.getByRole('link', { name: /Plaza Mayor e iglesia Nuestra Señora del Carmen/i }).click()

    const selector = page.getByRole('list', { name: 'Elegir fotografía' })
    await expect(selector.getByRole('button')).toHaveCount(7)
    const fotoHistorica = selector.getByRole('button', { name: /La misma plaza en 1998/i })
    await fotoHistorica.press('Enter')
    await expect(fotoHistorica).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#foto-activa').getByRole('img')).toHaveAttribute('src', '/images/plaza-1998.jpg')
  })

  test('muestra fotos documentales con créditos en Explorar, Cultura y Negocios', async ({ page }) => {
    const galleries = [
      { path: '/explorar', name: 'Celendín en fotografías', count: 4 },
      { path: '/cultura', name: 'Memoria y patrimonio', count: 3 },
      { path: '/negocios', name: 'Calles y comercio local', count: 2 },
    ] as const

    for (const gallery of galleries) {
      await page.goto(gallery.path)
      const region = page.getByRole('region', { name: gallery.name })
      const images = region.getByRole('img')
      await expect(images).toHaveCount(gallery.count)
      await expect(
        region.locator('a[href^="https://creativecommons.org/"]'),
      ).toHaveCount(gallery.count)

      const loaded = await images.evaluateAll(async (elements) => {
        const photos = elements as HTMLImageElement[]
        photos.forEach((photo) => {
          photo.loading = 'eager'
        })
        await Promise.all(photos.map((photo) => photo.decode().catch(() => undefined)))
        return photos.every((photo) => photo.complete && photo.naturalWidth > 0)
      })
      expect(loaded).toBe(true)
    }
  })

  test('la navegación inferior lleva a explorar', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page
      .getByRole('navigation', { name: /navegación principal/i })
      .getByRole('link', { name: /explorar/i })
      .click()
    await expect(page).toHaveURL(/\/explorar$/)
  })

  test('el menú Más en móvil abre las secciones adicionales y cierra con Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const trigger = page.getByRole('button', { name: 'Más' })
    await trigger.click()
    const dialog = page.getByRole('dialog', { name: 'Más secciones' })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('link', { name: /Negocios locales/i })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
  })

  test('la ficha inexistente explica el estado sin romper la app', async ({ page }) => {
    await page.goto('/lugares/no-existe')
    await expect(page.getByRole('heading', { name: /no existe o no está publicada/i })).toBeVisible()
  })

  test('la ruta desconocida muestra la página 404', async ({ page }) => {
    await page.goto('/ruta-que-no-existe')
    await expect(page.getByRole('heading', { name: /esta ruta no existe/i })).toBeVisible()
  })
})

for (const route of ROUTES) {
  test(`sin violaciones de accesibilidad en ${route.path}`, async ({ page }) => {
    await page.goto(route.path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()

    expect(
      results.violations.map((violation) => ({
        id: violation.id,
        nodes: violation.nodes.map((node) => node.target.join(' ')),
      })),
    ).toEqual([])
  })
}
