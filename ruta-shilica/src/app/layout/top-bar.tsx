import { Search, User } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

import { Logo } from '@/components/ui/logo'

const NAV = [
  { to: '/', label: 'Inicio' },
  { to: '/explorar', label: 'Explorar' },
  { to: '/mapa', label: 'Mapa' },
  { to: '/cultura', label: 'Cultura' },
  { to: '/el-coplero', label: 'El Coplero' },
  { to: '/negocios', label: 'Negocios' },
  { to: '/guia', label: 'Guía' },
] as const

export function TopBar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (!isHome) {
      setHidden(false)
      return
    }

    let lastScrollY = window.scrollY

    function updateHeader() {
      const currentScrollY = window.scrollY
      const distance = currentScrollY - lastScrollY

      if (currentScrollY < 32) {
        setHidden(false)
      } else if (distance > 8) {
        setHidden(true)
      } else if (distance < -8) {
        setHidden(false)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [isHome])

  return (
    <header
      className={
        isHome
          ? `fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-brand-night/30 text-brand-ivory backdrop-blur-md transition-[transform,opacity] duration-300 ease-out ${hidden ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`
          : 'sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur-md'
      }
    >
      <div className="rs-container flex min-h-18 flex-wrap items-center justify-between gap-2 py-2 md:px-4 lg:px-8">
        <Logo inverted={isHome} />

        <nav aria-label="Secciones" className="hidden md:block">
          <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-1 p-0 lg:gap-2">
            {NAV.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={
                    isHome
                      ? 'inline-flex min-h-12 min-w-12 items-center justify-center rounded-full px-3 text-sm font-semibold text-brand-ivory transition-colors hover:bg-white/10 aria-[current=page]:bg-white/15 lg:px-3.5 lg:text-base'
                      : 'inline-flex min-h-12 min-w-12 items-center justify-center rounded-full px-3 text-sm font-semibold text-eden-deep transition-colors hover:bg-eden/8 aria-[current=page]:bg-eden/12 lg:px-3.5 lg:text-base'
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <NavLink
          to="/perfil"
          className="hidden min-h-12 shrink-0 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-ink transition hover:brightness-110 md:inline-flex"
        >
          <User aria-hidden="true" className="size-4" /> Mi perfil
        </NavLink>
        <NavLink
          to="/explorar"
          aria-label="Buscar lugares"
          className={
            isHome
              ? 'grid size-12 shrink-0 place-items-center rounded-full border border-white/30 text-brand-ivory hover:bg-white/10 md:hidden'
              : 'grid size-12 shrink-0 place-items-center rounded-full border border-line text-eden-deep hover:bg-eden/8 md:hidden'
          }
        >
          <Search aria-hidden="true" className="size-5" />
        </NavLink>
      </div>
    </header>
  )
}
