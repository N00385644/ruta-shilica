# ADR 0002 — Monolithic modular architecture with Supabase backend

- **Status:** Accepted
- **Date:** 2026-12-11
- **Decision owners:** Producto e ingeniería de Ruta Shilica

## Contexto

Ruta Shilica debe soportar varios dominios que llegarán por etapas: un catálogo turístico verificado, rutas y mapas, eventos, negocios locales, comercio, reparto, roles y un asistente de IA con fuentes. El equipo inicial es pequeño y el objetivo de infraestructura para la primera etapa es S/0.

La arquitectura debe proporcionar límites claros entre módulos sin imponer el costo operativo de desplegar servicios independientes. También debe mantener los datos sensibles y transaccionales fuera del frontend público y hacer explícitas las reglas de autorización en la base de datos.

Las decisiones de plataforma relevantes son:

- un frontend React desplegado en Cloudflare Pages;
- un proyecto Supabase respaldado por PostgreSQL/PostGIS;
- Supabase Auth, Storage, Realtime y Edge Functions;
- migrations SQL versionadas y Row Level Security;
- Edge Functions acotadas para operaciones que requieren secretos o lógica de servidor privilegiada.

## Decisión

Ruta Shilica usará una arquitectura monolítica modular.

1. **Un frontend desplegable.** La aplicación de navegador permanece como una única compilación de Vite desplegada en Cloudflare Pages.
2. **Una base de datos primaria.** PostgreSQL en Supabase es el sistema de registro para contenido turístico, identidades, negocios, comercio y datos de auditoría. PostGIS permite consultas geográficas cuando existen coordenadas verificadas.
3. **Edge Functions acotadas.** Las Edge Functions se usan solo cuando una tarea necesita credenciales exclusivas del servidor, acceso privilegiado a la base de datos, integración con un proveedor externo, trabajo programado o un límite de seguridad. Cada función tiene una responsabilidad de dominio con nombre.
4. **Límites explícitos de módulo.** Las capacidades de producto viven bajo `src/features/`. Cada módulo encapsula su interfaz, hooks, consultas, mutaciones, esquemas y adaptadores específicos del dominio.
5. **Sin imports directos entre módulos.** Un módulo puede usar contratos compartidos e infraestructura desde `src/lib`, y el shell de aplicación desde `src/app`. No importa archivos internos de otro módulo.
6. **Dirección de dependencias en un solo sentido.** `app` coordina features; `features` puede usar componentes compartidos y `lib`; los componentes compartidos pueden usar `lib`; `lib` puede envolver proveedores externos. Una capa inferior no importa una capa superior.
7. **La autorización de base de datos es autoritativa.** RLS es deny-by-default y define el acceso por fila según rol y propiedad. Ocultar un control en React nunca sustituye una política de RLS.
8. **Los contratos tienen versión en los límites.** Las formas de base de datos que cruzan la red se validan. Las cargas útiles externas se validan antes de entrar al dominio de la aplicación.

## Mapa de carpetas objetivo

```text
src/
├── app/
│   ├── providers/              # Router, QueryClient, sesión Supabase y tema
│   ├── routes/                 # Definiciones de rutas y límites de lazy loading
│   ├── layouts/                # Layouts públicos, autenticados y por rol
│   └── contracts/              # Contratos públicos del nivel application
├── features/
│   ├── places/                 # Explorer, detail, verification y sources
│   ├── auth/                   # Login, registration y session UX
│   ├── routes/                 # Routes, GPX y permits
│   ├── events/                 # Calendar y festividades
│   ├── businesses/             # Business profile, products y promotions
│   ├── commerce/               # Orders, delivery y reconciliation
│   ├── ai/                     # Asistente fundamentado en fuentes
│   └── admin/                  # Operaciones explícitas y vistas de audit
├── components/                 # Primitivas accesibles y compartidas
├── lib/                        # Cliente Supabase, query keys, adapters y schemas
├── styles/                     # Tokens, estilos globales y resolvedor de temas
├── assets/                     # Assets propios o con licencia incluidos en la app
└── data/                       # Catálogos estáticos y demo seed claramente marcado

supabase/
├── migrations/                  # Schema, índices, triggers, roles y RLS
└── functions/                  # Operaciones de servidor acotadas
```

Un módulo puede exponer un punto de entrada público documentado, por ejemplo `features/places/api.ts`. Si otro módulo necesita esa capacidad, el punto de entrada debe ser estable y propiedad del módulo de origen. Copiar la misma implementación en dos módulos no es una solución válida para el límite.

El repositorio actual implementa `src/app/layout/`, `src/app/router.tsx`, `src/app/providers.tsx`, `src/components/ui/`, `src/features/places`, `src/features/commerce`, `src/features/culture`, `src/features/guide`, `src/features/map`, `src/features/profile` y `src/features/admin`. Los módulos `auth`, `ai`, `routes`, `events` y `businesses`, así como `supabase/functions/`, todavía no existen.

## Por qué no microservicios

Se rechazaron microservicios para la etapa actual porque:

- el equipo es pequeño y una división en servicios multiplicaría la responsabilidad y el trabajo de guardia;
- el objetivo de infraestructura es S/0 para la etapa inicial;
- los servicios independientes agregan costos de despliegue, supervisión, red, versionado e incidentes antes de validar el producto;
- la mayoría de módulos comparte la misma transacción PostgreSQL y el mismo modelo de autorización;
- un monolito modular conserva límites explícitos y permite una extracción futura si la evidencia la justifica.

La decisión no es “nunca separar”. Es “no operar sistemas distribuidos antes de que exista una necesidad medida”.

## Regla para extraer un módulo

Un módulo puede considerarse para extracción solo cuando se demuestra al menos una de estas condiciones:

1. tiene un responsable de dominio y una cadencia de lanzamientos claramente independientes;
2. requiere escalado o aislamiento de tiempo de ejecución materialmente diferentes;
3. posee un límite de seguridad o cumplimiento distinto que no puede mantenerse de forma segura dentro del despliegue actual;
4. sus requisitos de disponibilidad o rendimiento no se cumplen con el frontend y la base de datos compartidos;
5. la extracción cuenta con un presupuesto operativo aprobado y un responsable claro;
6. existen un contrato escrito, un plan de migración, un plan de observabilidad y un plan de reversión.

Candidatos habituales para una evaluación futura son el gateway de IA, el proxy de rutas y distancias, el procesamiento de webhooks de pago o el procesamiento pesado de medios. El contenido, el shell de autenticación y los módulos CRUD habituales permanecen en el monolito modular salvo que se cumplan los criterios de extracción.

## Consecuencias

### Positivas

- Una sola compilación y una sola base de datos mantienen simples el despliegue y el desarrollo local.
- Los límites de módulos son visibles en el sistema de archivos y pueden probarse de forma independiente.
- RLS proporciona un único modelo de autorización verificable.
- Las Edge Functions ofrecen un lugar claro para secretos y operaciones privilegiadas sin abrirlos al navegador.
- El equipo puede agregar un módulo sin crear un nuevo servicio, repositorio o pipeline de despliegue.
- Una extracción futura parte de un contrato explícito en vez de un acoplamiento accidental.

### Negativas

- El frontend y la base de datos se liberan juntos a nivel de módulo; una migración defectuosa puede afectar varios módulos.
- Un bundle grande del frontend puede crecer sin puntos de separación deliberados.
- Las utilidades compartidas pueden convertirse en un depósito de código si no se mantiene su responsabilidad explícita.
- Las Edge Functions pueden derivar en microservicios de propósito general si no se revisan sus límites.
- Un solo proyecto Supabase concentra el riesgo operativo; se deben vigilar las copias de seguridad, las pruebas de restauración y la política de inactividad.

## Alternativas consideradas

### Solo funciones serverless

**Rechazada como arquitectura completa.** Las funciones stateless son adecuadas para trabajos e integraciones aisladas, pero no reemplazan la necesidad de datos relacionales, transacciones, RLS, consultas geoespaciales, autenticación y una responsabilidad explícita.

### Backend separado con Next.js

**Rechazado.** Agregaría otro framework, despliegue y superficie de contratos, duplicando el enrutamiento y las responsabilidades de servidor. Cloudflare Pages junto con Supabase Edge Functions cubre las necesidades actuales de servidor con menos sobrecarga operativa.

### Firebase

**Rechazado.** El catálogo, las reglas de comercio, las asignaciones y los requisitos de auditoría se benefician de restricciones relacionales, soporte geoespacial y políticas SQL explícitas. Un modelo de documentos haría menos directas las reglas de autorización y reconciliación.

### Microservicios desde el inicio

**Rechazado.** El tamaño del equipo, el objetivo de infraestructura S/0 y la etapa de validación no justifican el costo operativo. La regla de extracción conserva una ruta futura sin pagar su costo desde el inicio.
