import {
  BookOpen,
  Compass,
  Feather,
  Home,
  Map,
  Menu,
  Package,
  Sparkles,
  Store,
  User,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router'

import { cx } from '@/lib/format'

const ITEMS = [
  { to: '/', label: 'Inicio', icon: Home, end: true },
  { to: '/explorar', label: 'Explorar', icon: Compass, end: false },
  { to: '/mapa', label: 'Mapa', icon: Map, end: false },
  { to: '/cultura', label: 'Cultura', icon: Sparkles, end: false },
  { to: '/el-coplero', label: 'Coplero', icon: Feather, end: false },
] as const

const MORE_ITEMS = [
  { to: '/negocios', label: 'Negocios locales', description: 'Comercios y servicios', icon: Store },
  { to: '/guia', label: 'Guía Shilica', description: 'Preguntas frecuentes y reglas', icon: BookOpen },
  { to: '/perfil', label: 'Mi perfil', description: 'Fichas guardadas y tema', icon: User },
  { to: '/pedidos', label: 'Mis pedidos', description: 'Estado del piloto comercial', icon: Package },
] as const

export function BottomNav() {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    closeRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  function closeMenu() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <>
      {open ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            aria-hidden="true"
            className="fixed inset-0 bg-brand-night/60 backdrop-blur-xs"
            onClick={closeMenu}
          />
          <div
            id="mobile-more-menu"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-menu-title"
            className="fixed inset-x-0 bottom-0 rounded-t-[var(--radius-sheet)] border-t border-line bg-surface p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-[var(--shadow-raised)]"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 id="mobile-menu-title" className="m-0 text-xl text-primary">
                Más secciones
              </h2>
              <button
                ref={closeRef}
                type="button"
                aria-label="Cerrar menú"
                onClick={closeMenu}
                className="grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-bg text-primary hover:bg-primary/10"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <ul className="m-0 grid list-none gap-2 p-0">
              {MORE_ITEMS.map(({ to, label, description, icon: Icon }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cx(
                        'flex min-h-14 items-center gap-3 rounded-[var(--radius-field)] border px-4 py-2.5 transition-colors',
                        isActive
                          ? 'border-primary/40 bg-primary/10 text-primary'
                          : 'border-line bg-bg/60 text-ink hover:bg-primary/5',
                      )
                    }
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold leading-tight">{label}</span>
                      <span className="text-xs text-muted">{description}</span>
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      <nav
        aria-label="Navegación principal"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/96 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_-18px_rgb(14_47_85/0.5)] backdrop-blur md:hidden"
      >
        <ul className="m-0 flex list-none items-stretch justify-around px-1">
          {ITEMS.map(({ to, label, icon: Icon, end }) => (
            <li key={to} className="flex-1">
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  cx(
                    'relative flex min-h-16 flex-col items-center justify-center gap-1 rounded-[var(--radius-field)] px-1 py-2 text-[0.6875rem] font-semibold',
                    isActive ? 'text-primary' : 'text-muted',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      aria-hidden="true"
                      className={cx(
                        'absolute inset-x-4 top-0 h-[3px] rounded-b-full transition-opacity',
                        isActive ? 'bg-teja opacity-100' : 'opacity-0',
                      )}
                    />
                    <Icon aria-hidden="true" className={cx('size-6', isActive && 'stroke-[2.4]')} />
                    <span>{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
          <li className="flex-1">
            <button
              ref={triggerRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-more-menu"
              onClick={() => setOpen((current) => !current)}
              className="relative flex min-h-16 w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-[var(--radius-field)] px-1 py-2 text-[0.6875rem] font-semibold text-muted"
            >
              <Menu aria-hidden="true" className="size-6" />
              <span>Más</span>
            </button>
          </li>
        </ul>
      </nav>
    </>
  )
}
