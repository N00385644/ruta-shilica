import { Outlet } from 'react-router'

import { BottomNav } from '@/app/layout/bottom-nav'
import { Footer } from '@/app/layout/footer'
import { OfflineBanner } from '@/app/layout/offline-banner'
import { TopBar } from '@/app/layout/top-bar'
import { SkyBackdrop } from '@/components/ui/sky-backdrop'
import { SkyPaint } from '@/components/ui/sky-paint'

export function AppShell() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SkyBackdrop />
      <SkyPaint />
      <a href="#contenido" className="rs-skip-link">
        Saltar al contenido
      </a>

      <OfflineBanner />
      <TopBar />

      <main id="contenido" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <BottomNav />
    </div>
  )
}
