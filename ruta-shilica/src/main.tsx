import '@fontsource-variable/fraunces'
import '@fontsource-variable/source-sans-3'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'

import { AppProviders } from '@/app/providers'
import { AppRouter } from '@/app/router'
import '@/styles/index.css'

const root = document.getElementById('root')
if (!root) throw new Error('Falta el elemento #root en index.html.')

createRoot(root).render(
  <StrictMode>
    <AppProviders>
      <AppRouter />
    </AppProviders>
  </StrictMode>,
)

if (import.meta.env.PROD) {
  registerSW({ immediate: true })
}
