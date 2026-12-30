import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Compass,
  Feather,
  Landmark,
  MapPin,
  Mountain,
  Navigation,
  Pyramid,
  Search,
  Store,
  Trees,
} from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'

import { AtmosphericShader } from '@/components/ui/atmospheric-shader'
import { HeroTimelapse } from '@/components/ui/hero-timelapse'
import { ParticleTitle } from '@/components/ui/particle-title'
import { LoadingAnnouncement, Skeleton } from '@/components/ui/skeleton'
import { RutaStory } from '@/features/home/ruta-story'
import { FeatureStory } from '@/features/places/feature-story'
import { PlaceCard } from '@/features/places/place-card'
import { content } from '@/lib/content'
import { useCategories, useDistricts, useFestivities, usePlaces } from '@/lib/hooks/use-content'
import { photoForFestivity } from '@/lib/photos'

const SECTIONS = [
  { to: '/explorar', title: 'Destinos', text: 'Paisajes, miradores y patrimonio', icon: Compass },
  { to: '/cultura', title: 'Fiestas y cultura', text: 'Festividades y patrimonio local', icon: CalendarDays },
  { to: '/negocios', title: 'Negocios locales', text: 'Comercios y servicios de la provincia', icon: Store },
  { to: '/el-coplero', title: 'El Coplero', text: 'Comparte una copla sin crear cuenta', icon: Feather },
] as const

const QUICK_CATEGORIES = [
  { to: '/explorar?categoria=mirador', label: 'Miradores', icon: Mountain },
  { to: '/explorar?categoria=naturaleza', label: 'Naturaleza', icon: Trees },
  { to: '/explorar?categoria=patrimonio', label: 'Patrimonio', icon: Landmark },
  { to: '/explorar?categoria=arqueologia', label: 'Arqueología', icon: Pyramid },
] as const

const TIMELAPSE_SRC = '/videos/timelapse-cristo-redentor.mp4'
const TIMELAPSE_POSTER = '/images/cielo-timelapse-dia.webp'

export function HomePage() {
  const navigate = useNavigate()
  const [searchText, setSearchText] = useState('')
  const places = usePlaces()
  const festivities = useFestivities()
  const categories = useCategories()
  const districts = useDistricts()
  const [lead, ...rest] = places.data?.slice(0, 3) ?? []
  const upcoming = festivities.data?.slice(0, 3) ?? []
  const demo = content.kind === 'demo'

  function searchPlaces(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    const query = searchText.trim()
    if (query) params.set('q', query)
    const search = params.toString()
    navigate(`/explorar${search ? `?${search}` : ''}`)
  }

  return (
    <div className="rs-home">
      <section aria-labelledby="portada" className="rs-home-hero">
        <HeroTimelapse src={TIMELAPSE_SRC} poster={TIMELAPSE_POSTER} width={1920} height={1080} />
        <AtmosphericShader variant="hero" className="z-1" />

        <motion.div
          className="rs-home-hero-copy"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="rs-home-region">
            <span aria-hidden="true" />
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Celendín, Cajamarca
            </motion.span>
          </p>
          <h1 id="portada">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <ParticleTitle tone="light" density="hero">
                El cielo azul<br />del Edén.
              </ParticleTitle>
            </motion.span>
          </h1>
          <motion.p
            className="rs-home-intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            Descubre los paisajes, las fiestas y la vida local de Celendín, en el corazón de Cajamarca.
          </motion.p>
          <motion.form
            className="rs-home-search"
            onSubmit={searchPlaces}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.5 }}
          >
            <label htmlFor="home-search">Busca un lugar o tema</label>
            <div className="rs-home-search-control">
              <Search aria-hidden="true" className="size-5 shrink-0" />
              <input
                id="home-search"
                type="search"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Ej. plaza, cascada, mirador"
              />
              <button type="submit">Buscar</button>
            </div>
          </motion.form>
          <motion.nav
            aria-label="Categorías rápidas"
            className="rs-home-chips"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.4 }}
          >
            {QUICK_CATEGORIES.map(({ to, label, icon: Icon }, i) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.08, duration: 0.35 }}
              >
                <Link to={to} className="rs-home-chip">
                  <Icon aria-hidden="true" className="size-4 shrink-0" />
                  <span>{label}</span>
                </Link>
              </motion.div>
            ))}
          </motion.nav>
          <motion.div
            className="rs-home-actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.4 }}
          >
            <Link to="/explorar" className="rs-home-textlink">
              Explorar todos los destinos <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="rs-home-location"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
        >
          <button
            type="button"
            className="rs-home-location-trigger"
            aria-label="Ubicación de la portada"
            aria-describedby="location-tooltip"
          >
            <Navigation aria-hidden="true" className="size-5" />
          </button>
          <div id="location-tooltip" role="tooltip" className="rs-home-location-tooltip">
            <div className="rs-home-location-card">
              <MapPin aria-hidden="true" className="size-5 shrink-0 text-oro" />
              <div>
                <p className="m-0 font-semibold">Mirador Cristo Redentor</p>
                <p className="rs-home-location-note">
                  Timelapse de portada. Autoría por confirmar.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <nav aria-label="Descubre Ruta Shilica" className="rs-container rs-home-quicknav">
        {SECTIONS.map(({ to, title, text, icon: Icon }) => (
          <Link key={to} to={to}>
            <span className="rs-home-quick-icon"><Icon aria-hidden="true" className="size-6" /></span>
            <span className="rs-home-quick-copy"><strong>{title}</strong><span>{text}</span></span>
            <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
          </Link>
        ))}
      </nav>

      <section aria-labelledby="fichas" className="rs-container rs-home-inventory">
        <div className="rs-home-heading">
          <div>
            <h2 id="fichas" className="rs-home-title rs-reveal">
              {demo ? 'Fichas en preparación' : 'Lugares para descubrir'}
            </h2>
            <p>{demo ? 'Conoce el inventario de lugares que estamos revisando.' : 'Paisajes y patrimonio de la provincia de Celendín.'}</p>
          </div>
          <Link to="/explorar" className="rs-home-textlink">
            Ver todas las fichas <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
        </div>

        {places.isPending ? (
          <>
            <LoadingAnnouncement />
            <Skeleton className="h-72" />
          </>
        ) : places.isError ? (
          <p role="alert" className="text-muted">No se pudo cargar el inventario de lugares.</p>
        ) : !lead ? (
          <p className="text-muted">Todavía no hay fichas disponibles.</p>
        ) : (
          <div className="rs-home-bento-grid">
            <FeatureStory place={lead} categories={categories.data} districts={districts.data} />
            {rest.length > 0 && (
              <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2">
                {rest.map((place) => (
                  <li key={place.id}>
                    <PlaceCard place={place} categories={categories.data} districts={districts.data} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      <RutaStory />

      <section aria-labelledby="calendario" className="rs-home-calendar">
        <div className="rs-container rs-home-calendar-inner">
          <div>
            <CalendarDays aria-hidden="true" className="mb-4 size-7 text-oro" />
            <h2 id="calendario" className="rs-home-title">
              <ParticleTitle tone="light" density="section">
                Fiestas y temporadas
              </ParticleTitle>
            </h2>
            <p>Las celebraciones que marcan el año en Celendín.</p>
            <Link to="/cultura" className="rs-home-textlink">
              Ver el calendario <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
          {festivities.isPending ? (
            <LoadingAnnouncement />
          ) : festivities.isError ? (
            <p role="alert">No se pudo cargar el calendario.</p>
          ) : upcoming.length === 0 ? (
            <p>Aún no hay festividades disponibles.</p>
          ) : (
            <ul className="rs-home-calendar-list">
              {upcoming.map((festivity) => {
                const photo = photoForFestivity(festivity.slug)
                return (
                  <li key={festivity.id} className="flex items-center gap-4">
                    {photo ? (
                      <div className="aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-lg border border-white/20 bg-brand-night sm:w-28">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          width={photo.width}
                          height={photo.height}
                          loading="lazy"
                          decoding="async"
                          className="block size-full object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="min-w-0">
                      <h3>{festivity.title}</h3>
                      <p>{festivity.dateNote}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}
