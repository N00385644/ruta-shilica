import { expect, test } from '@playwright/test'

test.describe('comportamiento PWA', () => {
  test('sirve el shell sin conexión tras la primera visita', async ({ page, context }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    await page.evaluate(async () => {
      await navigator.serviceWorker.ready
    })

    // El primer load registra el SW; el segundo ya queda controlado por él.
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    await context.setOffline(true)
    await page.reload()

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('status').filter({ hasText: /sin conexión/i })).toBeVisible()
  })

  test('expone un manifest instalable', async ({ page, request }) => {
    await page.goto('/')

    const href = await page.getAttribute('link[rel="manifest"]', 'href')
    expect(href).toBeTruthy()

    const response = await request.get(href ?? '/manifest.webmanifest')
    expect(response.ok()).toBe(true)

    const manifest = await response.json()
    expect(manifest.name).toBe('Ruta Shilica')
    expect(manifest.display).toBe('standalone')
    expect(manifest.start_url).toBe('/')
    expect(manifest.icons.length).toBeGreaterThan(0)
  })
})
