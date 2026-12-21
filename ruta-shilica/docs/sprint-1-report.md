# Ruta Shilica — Informe de entrega del Sprint 1

## Resumen

Este informe describe el estado real del repositorio al cierre de la documentación de Sprint 1. No presenta el producto como listo para producción.

El repositorio contiene una base Vite + React 19 + TypeScript 7 y un prototipo ampliado con PWA, tokens, shell de producto, adaptador Supabase, mapa, rutas públicas, pruebas y datos demo, además de la documentación de arquitectura, backlog, assets y diseño.

Los criterios de salida de Sprint 1 están **parcialmente cumplidos**: existe configuración para generar el manifest y el service worker, además de tokens, shell, migraciones, RLS y pruebas unitarias, de integración y E2E. Sin embargo, no hay evidencia de despliegue HTTPS, no se han ejecutado estos comandos en esta sesión y varias capacidades de producto siguen pendientes. Una implementación presente no equivale a producción verificada.

| Criterio de salida | Estado | Evidencia actual |
|---|---|---|
| HTTPS deploy | No verificado | No hay workflow de GitHub Actions ni evidencia de despliegue público en el repositorio |
| PWA instalable | Parcial | `vite-plugin-pwa`, manifest, iconos y service worker están configurados; la instalación, la actualización y el ciclo offline requieren validación en dispositivos representativos |
| Roles | Parcial | Existen roles y policies RLS en las migraciones; falta verificar su aplicación contra un proyecto Supabase real |
| Pruebas de RLS superadas | No verificado | Existen migraciones con RLS, pero no hay una suite SQL `supabase/tests/rls.sql` ni evidencia de ejecución contra Supabase |
| Tokens de diseño | Parcial | `src/styles/tokens.css` y `src/styles/themes.css` existen, pero sus nombres, radios y superficies no coinciden todavía con `DESIGN-SYSTEM.md` |
| Controles de calidad | Definidos, no verificados | `build`, `lint`, `typecheck`, `test` y `test:e2e` están definidos; no se ejecutaron en esta sesión |
| Contenido público verificado | No cumplido | La interfaz usa datos demo visibles como demo; no hay contenido público verificado en campo |

## Alcance entregado

### Incluido en el repositorio

- Aplicación Vite + React 19 + TypeScript 7 con React Strict Mode, React Router y shell de producto.
- Sistema de tokens CSS, Tailwind v4, tipografía local y siete temas estacionales.
- Configuración de PWA con `vite-plugin-pwa`, manifest, iconos y service worker de Workbox.
- Adaptador de contenido con modo demo y cliente Supabase opcional; el modo remoto queda condicionado a credenciales y RLS.
- Esquema de datos, funciones de transición, reglas de publicación, roles y policies RLS en `supabase/migrations/`.
- Semilla demo separada en `supabase/seed.sql` y contenido local de demostración en `src/data/demo-content.ts`.
- Pruebas unitarias, de integración y E2E, además de configuración de Vitest y Playwright.
- Diecisiete fotografías locales registradas y mapa interactivo de referencia con MapLibre.
- `AGENTS.md`, `DESIGN-SYSTEM.md` y este conjunto de ADR, backlog y registros.

### Implementado o definido, pero no verificado en esta sesión

- `build`, `lint`, `typecheck`, `test` y `test:e2e` están definidos, pero no se ejecutaron durante la redacción de este informe.
- La configuración del manifest y del service worker existe, pero no se generó ni probó un build de producción; la instalabilidad, el ciclo de actualización y el comportamiento offline requieren pruebas en dispositivos representativos.
- Las migraciones y policies RLS existen, pero no se aplicaron ni verificaron contra un proyecto Supabase real.
- El cliente Supabase es opcional y no se conectó a credenciales durante esta revisión.
- La aplicación opera con contenido demo visible como demo; no contiene lugares ni eventos públicos verificados en campo.
- La regla de publicación de la base de datos comprueba fuente, revisión, estado verificado y medio aprobado, pero todavía no exige coordenadas verificadas en campo.

### Fuera de alcance de este informe

No se ejecutó `npm`, ni se verificó el resultado de `npm run build`, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:e2e` o Playwright en esta sesión. El estado anterior es una inspección de archivos, no una certificación de CI.

## Estructura de carpetas

Estructura del repositorio después de esta entrega documental. Se omiten `node_modules/`, `dist/` y el `README.md` preexistente de la plantilla:

```text
ruta-shilica/
├── .env.example
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── vitest.config.ts
├── AGENTS.md
├── DESIGN-SYSTEM.md
├── public/
│   ├── favicon.svg
│   ├── icon-source.svg
│   ├── icons.svg
│   ├── logo-ruta-shilica.svg
│   ├── apple-touch-icon.png
│   ├── pwa-192x192.png
│   ├── pwa-512x512.png
│   ├── pwa-maskable-512x512.png
│   └── images/
│       └── manifest.json
├── scripts/
│   └── generate-icons.mjs
├── src/
│   ├── app/
│   ├── components/
│   ├── data/
│   ├── features/
│   ├── lib/
│   ├── styles/
│   ├── test/
│   └── main.tsx
├── supabase/
│   ├── migrations/
│   └── seed.sql
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
└── docs/
    ├── adr/
    │   ├── 0001-pwa-first.md
    │   ├── 0002-monolith-modular.md
    │   └── 0003-verified-content-only.md
    ├── assets-licenses.md
    ├── backlog.md
    └── sprint-1-report.md
```

`manifest.webmanifest` y el service worker se generan durante el build a partir de `vite.config.ts`; no existen como artefactos fuente en `public/`. `supabase/functions/` y `tests/a11y/` todavía no existen y no se crean directorios vacíos.

## Decisiones técnicas

| Decisión | Alternativa | Motivo |
|---|---|---|
| Vite + React + TypeScript | Next.js | Compilación simple, despliegue directo a Cloudflare Pages y control explícito del service worker. |
| Frontend SPA | SSR | El contenido dinámico se originará en Supabase; SSR no aporta al primer objetivo de validación. |
| TypeScript sin emisión | Emisión de JavaScript | Vite maneja el bundle; las referencias de proyecto separan la aplicación y el tooling. |
| Oxlint | ESLint + plugin suite | Menor superficie de configuración para el estado inicial del repositorio. |
| Un monolito modular | Servicios independientes | Tamaño de equipo, presupuesto objetivo S/0 y baja complejidad operativa; ver ADR 0002. |
| Supabase único | Firebase / backend separado | Necesita relaciones, PostGIS, RLS, auditoría y reglas de comercio explícitas. |
| PWA como primera etapa | Flutter nativo con Android primero | Validación por enlace o QR sin tarifa de tienda ni revisión; ver ADR 0001. |
| Publicación solo verificada | Publicar con una insignia “unverified” | Reduce el riesgo y evita que el usuario ignore las advertencias de forma sistemática; ver ADR 0003. |
| Tokens semánticos | Colores hex en componentes | Permite temas estacionales sin cambiar el markup ni la lógica. |
| Fuentes WOFF2 locales | Google Fonts CDN | Mejor control de red, privacidad y comportamiento offline. |
| Roles y RLS en DB | Ocultar controles solo en React | La autorización debe ser verificable en el backend y resistente a bypass del cliente. |
| Demo seed separado | Datos demo en producción | Evita confundir registros sintéticos con lugares, personas o negocios reales. |

## Tokens y sistema de diseño

### Contrato definido

- Marca/nav/CTA: Azul Edén `#174A80`.
- Fondo de cielo y mapa: Cielo shilico `#79BCE2`.
- Fondo editorial: Blanco toquilla `#F7F3E9`.
- Patrón y borde: Paja natural `#CBB68B`.
- Naturaleza: Verde campiña `#3D6548`.
- Patrimonio: Teja andina `#A65336`.
- Comercio y sabor: Chocolate `#513025`.
- Acento de festividad: Oro del Carmen `#D6AD54`.
- Texto: `#242925`.
- Superficie: `#FFFFFF`.
- Fraunces variable 600 para encabezados y contenido editorial; Source Sans 3 variable para interfaz y cuerpo del texto.
- Espaciado: 4/8/12/16/24/32/48/64 px.
- Radio: 8–16 px, 12 px por defecto.
- Borde: 1 px.
- Objetivo táctil mínimo: 48 px.

### Implementación actual

Los tokens anteriores están documentados en `DESIGN-SYSTEM.md` y parcialmente implementados en `src/styles/tokens.css`, `src/styles/themes.css` y `src/styles/index.css`. La aplicación usa Tailwind v4, Fraunces y Source Sans 3 locales, y un resolvedor para los siete temas estacionales.

Queda pendiente una auditoría visual y de contraste que compruebe cada estado y tamaño sobre los componentes reales.

## PWA

### Estado actual

**Implementado parcialmente.** `vite.config.ts` registra React, Tailwind y `vite-plugin-pwa`. La configuración incluye manifest, iconos 192/512, icono maskable, precache, fallback de navegación, runtime caching para API y medios, limpieza de cachés antiguas y actualización automática. El manifest y el service worker se generan durante el build; no se ha verificado su artefacto de producción en esta sesión.

La lista `includeAssets` solo incorpora `favicon.svg` y `apple-touch-icon.png`; los demás iconos referenciados por el manifest se distribuyen como assets públicos del build.

No se ejecutó una instalación real de la PWA ni una matriz de dispositivos iOS y Android en esta sesión. La estrategia de actualización automática requiere una revisión de UX antes de reemplazar contenido sin guardar.

### Contrato de manifest requerido para cerrar Sprint 1

La tabla contrasta el contrato documental con la configuración actual. Los campos no indicados en `vite.config.ts` quedan pendientes.



| Campo | Valor o regla requerida |
|---|---|
| `name` | Ruta Shilica |
| `short_name` | Ruta Shilica |
| `description` | El cielo azul del Edén. Turismo, cultura, comercio y comunidad en Celendín. |
| `id` | Identificador estable de la app, por ejemplo `/`; no configurado actualmente |
| `start_url` | `/` |
| `scope` | `/` |
| `display` | `standalone` |
| `lang` | `es-PE` |
| `theme_color` | `#174A80` |
| `background_color` | `#F7F3E9` |
| `icons` | PNG 192, PNG 512 y maskable 512 generados desde el símbolo propio; faltan PNG con `purpose: 'any'` explícito y aprobación cultural |
| `orientation` | `portrait-primary` está configurado; validar con pruebas de dispositivos representativos |

### Estrategia requerida del service worker

| Recurso | Estrategia objetivo | Regla para datos sensibles |
|---|---|---|
| Build assets y app shell | Precache | Solo assets públicos del build |
| Navigation | Fallback a `index.html` | Sin incorporar datos personales al fallback |
| Published public content | NetworkFirst con timeout y fallback de caché | Solo respuestas `published`; no cachear drafts |
| Static media local | CacheFirst con límites de entrada y expiración | Solo assets con licencia y checksum registrados |
| Wikimedia media | Network runtime caching opcional y limitado | Mantener la atribución; no asumir permanencia |
| Auth, profiles, orders, payments, reservations, admin data | Network only | Nunca cachear ni persistir en service worker/IndexedDB |
| AI y route proxies | Network only | No cachear respuestas con datos de usuario |

La configuración usa `registerType: 'autoUpdate'`; antes del lanzamiento debe ofrecer una acción explícita “Actualizar” o un mecanismo equivalente que no reemplace la app mientras el usuario está en un flujo con datos sin guardar.

## Supabase

### Estado actual

**Implementado parcialmente.** Existen:

- `supabase/migrations/0001_init_schema.sql` y `supabase/migrations/0002_rls_policies.sql`;
- un cliente Supabase opcional en `src/lib/supabase/client.ts`;
- roles, políticas RLS y funciones de transición en las migraciones;
- `.env.example` y un modo demo que no requiere credenciales.

No existe UI de autenticación conectada, `supabase/functions/` ni una suite SQL de pruebas RLS. Las migraciones no se aplicaron contra un proyecto Supabase real durante esta revisión.

### Modelo de datos objetivo

La migration actual crea: `profiles`, `districts`, `categories`, `places`, `routes`, `media`, `place_media`, `festivities`, `businesses`, `memberships`, `products`, `promotions`, `reservations`, `orders`, `order_items`, `order_events`, `receipts`, `couriers`, `payouts`, `payments`, `refunds`, `favorites`, `business_favorites`, `reviews`, `stamps`, `knowledge`, `audit_logs`, `route_guides`, `app_meta` y `delivery_pins`. La tabla `sources` descrita en el contrato original aún no existe; la trazabilidad actual usa `source_url` y, en algunos dominios, `source`.

La migration inicial no necesita crear todas las tablas a la vez, pero no puede publicar una tabla sensible sin su RLS, su matriz de acceso y sus pruebas. La tabla `sources` sigue pendiente de reconciliarse con el contrato editorial.

### RLS con acceso denegado por defecto

Toda tabla con datos debe habilitar RLS y usar policies explícitas por rol. `auth.uid()` identifica al usuario; el rol se valida en el servidor. Ninguna policy permite accidentalmente `anon` sobre datos privados.

| Rol | Alcance de lectura | Alcance de escritura | Exclusiones explícitas |
|---|---|---|---|
| Anónimo | Contenido `published` | Ninguno | Drafts, perfiles, órdenes, pagos y reservas |
| Cliente | Perfil, favoritos, reservas y órdenes propios | Sus propios datos sujetos a state machine | Datos de otros clientes, editor/admin y pagos de terceros |
| Comerciante | Negocios asignados y órdenes autorizadas | Su negocio y las transiciones permitidas | Otros negocios, órdenes ajenas, pagos no autorizados y DNI innecesario |
| Repartidor | Órdenes asignadas, solo el mínimo necesario | Estado de asignación y entrega | Dirección antes de la asignación, DNI y catálogo de pagos |
| Editor | Lugares, medios, eventos y fuentes de trabajo | Contenido editorial dentro del workflow | Pagos, DNI y pagos a repartidores |
| Administrador | Operaciones explícitas | Operaciones auditadas | Acceso MFA y auditoría obligatorios; minimización sigue aplicando |

### Regla de publicación

La función `public.publish_place(uuid)` exige `source_url`, `reviewed_at`, `verification_status = 'verified'` y al menos un medio con `permission_status = 'approved'`. Sin embargo, todavía no exige coordenadas verificadas en campo: la regla vigente en `AGENTS.md` y ADR 0003 no está completamente implementada en esa función. Las coordenadas deben permanecer en `NULL` hasta la verificación de campo y `publish_place` debe rechazar la publicación mientras no exista esa evidencia.

## Modo offline

### Estado actual

**Implementado parcialmente.** IndexedDB guarda únicamente fichas descargadas por la persona usuaria mediante el store `saved-places`, con fallback en memoria y fecha de guardado. La configuración de Workbox define precache y runtime caching para rutas `/api/` y `/assets/media/`; no se ha observado en el repositorio una API bajo esas rutas.

No existe una caché persistente de TanStack Query, sincronización en segundo plano ni una cola de órdenes offline.

### Almacenes requeridos para el modelo offline de Sprint 3

Los nombres de esta tabla son un contrato propuesto; solo existe hoy el almacén `saved-places`. No deben interpretarse como capacidades implementadas.

| Almacén | Contenido | Política |
|---|---|---|
| `published-places` | Payload público de lugares `published` | Invalidar por `reviewed_at`/versión; no guardar drafts |
| `districts` | Catálogo público de 12 distritos | Invalidar cuando cambie la revisión del catálogo |
| `routes` | Segmentos de ruta verificados | No guardar distancias, permisos o itinerarios sin revisión |
| `media-metadata` | URLs, créditos y metadatos de medios | Las imágenes remotas pueden requerir internet; no simular disponibilidad local |
| `offline-manifest` | Versión, última sincronización y claves almacenadas en caché | Permite detectar la eliminación del almacenamiento y contenido desactualizado |

### Contenido que no se almacena en caché

- access tokens, refresh tokens y session credentials;
- perfil, DNI, teléfono o dirección;
- órdenes, ítems de orden, reservas, cotizaciones, pagos, reembolsos, comprobantes, liquidaciones o reclamaciones;
- drafts del Editor o contenido no `published`;
- respuestas de la IA que contengan contexto privado;
- coordenadas no verificadas ni marcadores derivados;
- capturas o archivos de pago en la caché de la aplicación.

### Advertencia sobre la eliminación del almacenamiento

El navegador puede eliminar el almacenamiento por presión de espacio, políticas del dispositivo o cantidad de tiempo sin uso. La app debe:

1. detectar que un store ya no existe o su versión está desfasada;
2. mostrar “Contenido no disponible offline” en vez de un error vacío;
3. permitir una descarga nueva explícita;
4. indicar “Última actualización” para ubicación y contenido;
5. no prometer que una descarga permanece indefinidamente.

Background Sync no se garantiza la entrega de órdenes. Las órdenes requieren conectividad y confirmación de estado; una acción offline solo puede crear una cola local claramente identificada si se implementa y valida.

## Accesibilidad

### Implementado en la aplicación actual

- Estructura semántica, encabezados jerárquicos, navegación por teclado y foco visible en componentes compartidos.
- Alternativa de lista y navegación por teclado en la vista de mapa.
- Formularios con etiquetas y errores asociados.
- Objetivo táctil de 48 × 48 px definido en el sistema visual; la implementación actual conserva 44 px en `Button` de tamaño `sm`, `.rs-nav-link` y varios enlaces, por lo que requiere corrección y validación.
- `prefers-reduced-motion` y `forced-colors` contemplados en los estilos globales; Data Saver y `prefers-contrast` todavía no tienen soporte explícito.
- El componente `PhotoCredit` muestra autor, licencia y enlace en la portada, el explorador y las tarjetas de lugar.
- Las fotografías locales están inventariadas en `public/images/manifest.json`; el catálogo de la interfaz expone 12 de las 17 imágenes registradas.

La presencia de fotografías, créditos o vistas no equivale a contenido editorial verificado; la interfaz mantiene visible el carácter demo de sus registros.
- Pruebas E2E que recorren las rutas principales y ejecutan axe sobre ellas.

Estas pruebas existen en código, pero no se ejecutaron durante esta revisión; por tanto, no constituyen evidencia de conformidad WCAG 2.2 AA.

### Pendiente

- Ejecutar y archivar los resultados de axe-core, Lighthouse y la auditoría manual.
- Auditar el componente `PhotoCredit` y la atribución del mapa en todos los estados de la interfaz.
- Corregir los objetivos táctiles de 44 px para alcanzar el mínimo de 48 px o documentar una excepción justificada.
- Verificar contraste 4.5:1 para texto normal y 3:1 para componentes en todos los temas.
- Probar navegación completa por teclado, trampas y devolución de foco en cada flujo.
- Probar zoom 200%, reflujo, Data Saver, `prefers-contrast` y `forced-colors`.
- Realizar una revisión con discapacidad.
- Validar los siete temas estacionales en dispositivos representativos.
- Auditar el contenido visible y la identificación demo antes de una validación beta.

### Nota editorial

La interfaz contiene vistas y datos de demostración visibles como tales. La existencia de una fotografía, un crédito o una ficha en la UI no certifica que el lugar, el evento, el precio, el horario o la condición local haya sido verificado en campo.

## Pruebas

### Estado actual

Existen `vitest.config.ts`, `playwright.config.ts` y pruebas en `tests/unit`, `tests/integration` y `tests/e2e`. Los scripts `npm run test`, `npm run test:e2e` y `npm run typecheck` están definidos. No se ejecutaron en esta sesión, por lo que el informe no declara suites en verde. La configuración E2E intenta cargar el shell sin conexión después de la primera visita; esa prueba depende del build generado por `npm run preview` y no certifica por sí sola el comportamiento de cada ruta.

| Suite existente o requerida | Alcance | Comprobaciones que debe realizar |
|---|---|---|
| `tests/unit/content.test.ts` | Regla editorial y semilla demo | No publica fichas, no verifica coordenadas y no inventa precios, horarios ni contactos |
| `tests/unit/format.test.ts` | Formato | Fechas, precios y valores nulos |
| `tests/unit/season.test.ts` | Temas estacionales | Solo se activa una festividad verificada dentro de su rango; la resolución de solapamientos por `priority` sigue pendiente |
| `tests/unit/validation.test.ts` | Validación de entrada | Casos límite y datos no verificados |
| `tests/integration/home.test.tsx` | Portada | Contenido demo visible y navegación |
| `tests/integration/explore.test.tsx` | Explorador | Filtros, búsqueda y estados de contenido |
| `tests/integration/place-detail.test.tsx` | Detalle de lugar | Ficha demo, fuentes y ausencia de datos inventados |
| `tests/e2e/smoke.spec.ts` | Rutas principales y axe | Carga sin errores de consola; sin violaciones de accesibilidad detectadas por axe |
| `tests/e2e/pwa.spec.ts` | PWA | Manifest y shell sin conexión tras la primera visita; no cubre datos publicados ni sincronización de contenido |
| `tests/unit/publication-gate.test.ts` | Regla editorial | **Requerida:** rechaza `source_url`, `reviewed_at`, estado verificado o medio aprobado faltante; rechaza coordenadas no verificadas |
| `tests/unit/pin-hash.test.ts` | PIN de entrega | **Requerida:** hash, expiración, uso único y límite de intentos |
| `tests/unit/payment-evidence.test.ts` | Evidencia de pago | **Requerida:** una captura Yape/Plin permanece `pending`, nunca `paid` |
| `tests/integration/auth.test.tsx` | Auth UI | **Requerida:** loading, error, sign-in, sign-out y sesión no expuesta |
| `tests/integration/editor.test.tsx` | Editor | **Requerida:** cada requisito de publicación fallido bloquea la transición |
| `supabase/tests/rls.sql` | RLS | **Requerida:** select/insert/update/delete por rol y aislamiento entre usuarios |

Las pruebas de RLS deben ejecutarse con usuarios y claims representativos. “No devuelve filas” no es suficiente: se debe comprobar también que un rol no puede escribir, modificar ni borrar datos ajenos.

## Métricas de calidad

| Métrica | Objetivo | Estado actual |
|---|---:|---|
| LCP | ≤ 2.5 s at p75 | No medido |
| INP | ≤ 200 ms at p75 | No medido |
| CLS | ≤ 0.1 at p75 | No medido |
| Violaciones de axe | 0 critical/serious en flujos prioritarios | No medido; existe una suite E2E, pero no se ejecutó |
| Objetivo táctil | ≥ 48 × 48 px | No validado; hay controles de 44 px que deben corregirse |
| TypeScript | Strict, sin `any` | `tsconfig.app.json` declara `strict: true`, `noUnusedLocals` y `noUnusedParameters`; existe script `typecheck`, pero no se ejecutó |
| Bundle budget | Por definir con datos reales | No medido |
| RLS | Acceso denegado por defecto y pruebas en verde | Policies implementadas; pruebas SQL requeridas y no ejecutadas |

Los objetivos de Core Web Vitals se medirán en un build de producción y en condiciones representativas de móvil, no en el dev server. Un dato de laboratorio no sustituye una medición p75.

## Cómo ejecutar

```bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

Comandos de calidad definidos por el contrato de Sprint 1:

```bash
npm run test
npm run test:e2e
npm run typecheck
```

Playwright necesitará sus navegadores instalados en el entorno que ejecute E2E. Existe `.env.example`; la configuración de un proyecto Supabase real y sus credenciales siguen pendientes.

## NO VERIFICADO / bloqueos

### PWA y despliegue

- La PWA está configurada, pero no hay evidencia de instalación ni de una matriz de dispositivos reales.
- No hay workflow de GitHub Actions ni evidencia de despliegue HTTPS.
- La actualización automática requiere una revisión de UX para proteger contenido sin guardar.

### Datos y backend

- El cliente Supabase existe, pero no se conectó a credenciales ni se aplicaron las migraciones a un proyecto real.
- Existen tablas, índices, roles y policies; falta una suite SQL que pruebe lectura, escritura y aislamiento por rol.
- No hay Auth conectado ni `supabase/functions/`.
- `public.publish_place(uuid)` no exige coordenadas verificadas en campo y debe reforzarse antes de publicar contenido real.
- No hay lugares, eventos, negocios, reservas u órdenes públicos verificados en campo.
- No hay coordenadas verificadas en campo ni contenido real listo para publicación.

### Integraciones

- No hay una clave API de Gemini conectada.
- No hay Edge Function para consultar Gemini.
- No hay proxy de OpenRouteService.
- No hay clave ni integración de pagos.
- No hay generación real de comprobantes ni reconciliación.
- No hay implementación del PIN de entrega.
- No hay un proveedor de teselas aprobado para producción; la atribución `© OpenStreetMap contributors` está configurada en la vista de mapa.
- No hay webhook de pagos ni claves de idempotencia.

### Producto y diseño

- El shell, los tokens, los temas, el mapa, el explorador, el detalle de lugar, el calendario, el comercio, la guía y las vistas de administración existen como alcance ampliado, pero el contenido sigue siendo demo o queda sin verificación.
- No hay backend operativo para comercio, pedidos, Auth ni revisión editorial.
- Falta una auditoría visual final del logo y sus exportaciones.
- `public/icons.svg` es el único asset de plantilla que permanece en el repositorio; `public/favicon.svg` ya fue sustituido por el símbolo del producto.

### Calidad

- Existen suites unitarias, de integración y E2E, pero no se ejecutaron durante esta revisión.
- No hay evidencia archivada de axe, Lighthouse ni Core Web Vitals.
- No hay pruebas manuales en dispositivos reales, ni en iOS ni en Android.
- No hay revisión de accesibilidad con personas con discapacidad.
- No hay prueba de restauración de Supabase ni plan de copias de seguridad verificado.
- No hay revisión legal de la Ley 29733 y su reglamento.
- No hay prueba de carga.
- No hay monitorización, alertas, seguimiento de errores ni runbook de incidentes.
- No hay soporte de usuarios ni proceso de reporte de contenido incorrecto.

## Próximos pasos

### Antes de cerrar Sprint 1

1. Ejecutar `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build` y `npm run test:e2e`; archivar la evidencia.
2. Aplicar las migraciones en un proyecto Supabase de prueba y crear `supabase/tests/rls.sql`.
3. Configurar GitHub Actions y un despliegue de preview con evidencia HTTPS.
4. Verificar instalabilidad, actualización y comportamiento offline en Android e iOS representativos.
5. Completar la auditoría visual, de contraste y de accesibilidad de los componentes reales, y corregir los objetivos táctiles de 44 px.
6. Reforzar `public.publish_place(uuid)` para exigir coordenadas verificadas en campo.
7. Retirar `public/icons.svg` y cualquier otro asset de plantilla restante.
8. Obtener la aprobación cultural del logo y registrar sus exportaciones finales.
9. Ejecutar la revisión legal de datos personales antes de cargar datos reales.

### Sprint 2

- Completar Explorer con filtros por distrito y categoría y conectarlo a contenido verificado.
- Completar el detalle del lugar con `source_url`, `reviewed_at`, `verification_status` y créditos de medios.
- Publicar un calendario de eventos verificados.
- Implementar el editor de lugares, medios, eventos y fuentes.
- Completar la regla de publicación en la base de datos y la UI, incluida la verificación de coordenadas en campo.
- Completar los estados `loading`, `empty`, `error` y `offline` para los flujos nuevos.
- Ampliar la cobertura de pruebas unitarias, de integración y smoke E2E del journey público.
- Ejecutar axe y navegación por teclado en las rutas prioritarias.
- Preparar la validación beta sin publicar contenido no verificado.
