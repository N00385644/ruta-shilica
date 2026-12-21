import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'

import { AppShell } from '@/app/layout/app-shell'
import { RouteEffects } from '@/app/layout/route-effects'
import { RouteErrorPage } from '@/app/route-error-page'
import { AdminPage } from '@/features/admin/admin-page'
import { BusinessesPage } from '@/features/commerce/businesses-page'
import { OrdersPage } from '@/features/commerce/orders-page'
import { CopleroRoute } from '@/features/coplero'
import { CulturePage } from '@/features/culture/culture-page'
import { GuidePage } from '@/features/guide/guide-page'
import { HomePage } from '@/features/home/home-page'
import { NotFoundPage } from '@/features/not-found/not-found-page'
import { ExplorePage } from '@/features/places/explore-page'
import { PlaceDetailPage } from '@/features/places/place-detail-page'
import { ProfilePage } from '@/features/profile/profile-page'
import { Skeleton } from '@/components/ui/skeleton'

/** MapLibre pesa; se carga solo al abrir el mapa. */
const MapPage = lazy(async () => {
  const module = await import('@/features/map/map-page')
  return { default: module.MapPage }
})

function MapFallback() {
  return (
    <div className="rs-container flex flex-col gap-4 py-8">
      <Skeleton className="h-10 w-1/2" />
      <Skeleton className="h-[420px]" />
      <p role="status" className="sr-only">
        Cargando el mapa
      </p>
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <>
        <RouteEffects />
        <AppShell />
      </>
    ),
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'explorar', element: <ExplorePage /> },
      { path: 'lugares/:slug', element: <PlaceDetailPage /> },
      {
        path: 'mapa',
        element: (
          <Suspense fallback={<MapFallback />}>
            <MapPage />
          </Suspense>
        ),
      },
      { path: 'cultura', element: <CulturePage /> },
      { path: 'el-coplero', element: <CopleroRoute /> },
      { path: 'negocios', element: <BusinessesPage /> },
      { path: 'guia', element: <GuidePage /> },
      { path: 'pedidos', element: <OrdersPage /> },
      { path: 'perfil', element: <ProfilePage /> },
      { path: 'admin', element: <AdminPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
