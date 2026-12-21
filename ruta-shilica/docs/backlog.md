# Ruta Shilica — Backlog de producto

## Cómo se usa este backlog

- Proceso: Scrum con sprints de 2 semanas.
- Tablero: `To do` → `Doing` → `Review` → `Done`.
- Estimación total: 16 semanas, sprints 0–7.
- Horizonte de referencia: Carnaval 2027 como showcase **solo si** la validación y las pruebas permiten un lanzamiento seguro. Si no, se prioriza la calidad y la siguiente festividad confirmada.
- Cada historia tiene criterios de aceptación observables. “Verificar” significa comprobar evidencia; no significa suponer que un dato es cierto.
- Las historias no contienen precios, horarios, capacidades, rutas o coordenadas inventadas.
- Este documento conserva el alcance planificado y sus criterios. Las casillas no son un inventario del código existente: una vista demo o un prototipo no cierra una historia por sí solo. El estado observado del Sprint 1 se registra en `docs/sprint-1-report.md`.

---

## Sprint 0 — Validación y preparación (semanas 1–2)

### Objetivo

Validar que Ruta Shilica aporta valor a visitantes, comercio local y aliados, y establecer un prototipo que no dependa de datos inventados.

### Criterios de salida

- [ ] 30 personas han participado en la validación.
- [ ] 10 negocios han sido revisados mediante entrevistas documentadas.
- [ ] 20 lugares candidatos están registrados con estado de verificación; ninguno se publica sin evidencia.
- [ ] La dirección de marca, el prototipo y el modelo de permisos están definidos.
- [ ] Se registraron al menos 5 aliados interesados.
- [ ] La hipótesis comercial se registra como hipótesis, no como precio vigente.

### Historias de usuario

- [ ] **Como visitante, quiero entender el propósito de Ruta Shilica, para decidir si me sirve.**  
  **Criterios de aceptación:**
  - La propuesta de valor se explica en una sesión breve sin afirmaciones de cobertura que no estén validadas.
  - Se registra qué tareas, información y formatos entiende cada participante.
  - No se muestran datos reales sin autorización.

- [ ] **Como visitante, quiero recorrer un prototipo de exploración, detalle de lugar y calendario, para evaluar la experiencia.**  
  **Criterios de aceptación:**
  - El prototipo permite completar al menos tres tareas principales.
  - Se observan y registran errores de comprensión, no solo preferencias estéticas.
  - Los comentarios se asocian a una sesión identificable sin exponer datos personales en el reporte.

- [ ] **Como visitante, quiero comparar cómo obtengo hoy información turística local, para medir la alternativa.**  
  **Criterios de aceptación:**
  - Se registra el canal usado, el tiempo aproximado y la fuente que considera confiable.
  - Se identifican tareas no cubiertas por el prototipo.

- [ ] **Como dueño de un negocio, quiero explicar cómo vendo o participo, para validar la hipótesis comercial.**  
  **Criterios de aceptación:**
  - Se entrevistan 10 negocios y se registra su disposición a probar, no solo su interés verbal.
  - Los rangos S/15–30/mes, S/30–60/mes, 5–10% de comisión, S/3–5 de reparto, 5–10% de ventas y S/30–100/mes se presentan como intervalos de prueba.
  - No se crea un compromiso antes de validar la disposición de pago.

- [ ] **Como editor, quiero inventariar 20 lugares candidatos, para preparar un catálogo verificable.**  
  **Criterios de aceptación:**
  - Cada lugar tiene nombre provisional, fuente candidata, licencia del medio disponible, fecha de revisión pendiente y estado de verificación.
  - Las coordenadas permanecen en `NULL` salvo verificación de campo.
  - Los datos ausentes se registran como ausentes.

- [ ] **Como editor, quiero aplicar un checklist de fuentes y licencias, para no publicar material sin respaldo.**  
  **Criterios de aceptación:**
  - Cada medio tiene URL de la fuente o una referencia, autor u origen, licencia y decisión de permiso.
  - Las imágenes de Wikimedia se registran con origen, licencia y decisión de permiso; una copia local conserva su checksum y no altera la atribución.
  - Cualquier recorte o edición se registra antes de usarse.

- [ ] **Como responsable de producto, quiero una dirección de marca usable, para presentar una propuesta coherente.**  
  **Criterios de aceptación:**
  - Se aplican los tokens de marca, Fraunces y Source Sans 3 en el prototipo.
  - El símbolo funcional se prueba a 32 px, pero su estado cultural se documenta como pendiente de revisión.
  - No se usan fotografías genéricas como si documentaran Celendín.

- [ ] **Como responsable de producto, quiero definir roles y permisos, para preparar una arquitectura segura.**  
  **Criterios de aceptación:**
  - Existen definiciones para Anónimo, Cliente, Comerciante, Repartidor, Editor y Administrador.
  - Editor no accede a pagos ni DNI.
  - Repartidor recibe la dirección solo después de una asignación.
  - Administrador requiere MFA y registro de auditoría.

- [ ] **Como responsable de producto, quiero registrar aliados interesados, para medir si existe una comunidad inicial.**  
  **Criterios de aceptación:**
  - Se cuentan solo aliados que aceptan una acción o colaboración concreta.
  - El criterio de salida es de al menos 5 aliados interesados.
  - No se confunde expresión de interés con participación activa.

---

## Sprint 1 — Foundation: PWA, tokens, auth y Supabase (semanas 3–4)

### Objetivo

Establecer una base instalable, segura y desplegada sobre la que construir el catálogo, sin mostrar datos reales todavía.

### Criterios de salida

- [ ] Despliegue público HTTPS en Cloudflare Pages mediante GitHub Actions.
- [ ] La PWA es instalable y tiene manifest, service worker e iconos válidos.
- [ ] Los roles están definidos en el backend y RLS es deny-by-default.
- [ ] Las pruebas de RLS pasan por rol y prueban aislamiento.
- [ ] Los tokens de diseño están disponibles como CSS custom properties.
- [ ] Lint, type-check, tests y build están verdes.

### Historias de usuario

- [ ] **Como desarrollador, quiero una base Vite + React + TypeScript estricta, para iterar sin deuda inicial.**  
  **Criterios de aceptación:**
  - `npm run dev`, `npm run build` y `npm run lint` funcionan.
  - TypeScript no usa `any` ni emite artefactos en build.
  - React Router está configurado en `src/app`.

- [ ] **Como desarrollador, quiero Tailwind v4 conectado a los tokens, para no duplicar valores visuales.**  
  **Criterios de aceptación:**
  - Los tokens existen como custom properties en `src/styles`.
  - Tailwind consume esos tokens.
  - No aparece el degradado violeta de la plantilla Vite.

- [ ] **Como usuario, quiero instalar Ruta Shilica desde el navegador, para abrirla como una aplicación.**  
  **Criterios de aceptación:**
  - El manifest contiene name, short name, start URL, scope, display, theme/background color, iconos de 192/512 y maskable.
  - El service worker se registra en producción y expone estado offline.
  - En iOS se documenta “Add to Home Screen” cuando no exista aviso de instalación.
  - No se promete GPS en segundo plano.

- [ ] **Como usuario, quiero una interfaz adaptable y navegable por teclado, para usar la app desde cualquier dispositivo.**  
  **Criterios de aceptación:**
  - Hay landmarks y encabezados jerárquicos.
  - Los objetivos interactivos miden al menos 48 × 48 px.
  - El foco es visible.
  - Los estados loading, empty, error y offline están contemplados.

- [ ] **Como visitante, quiero registrarme e iniciar sesión, para acceder a funciones de Cliente.**  
  **Criterios de aceptación:**
  - El flujo usa Supabase Auth.
  - La sesión y el cierre de sesión funcionan sin exponer tokens en registros ni en almacenamiento inseguro.
  - Los errores de auth son comprensibles y no revelan si una cuenta existe fuera del contexto permitido.

- [ ] **Como desarrollador, quiero migrations versionadas para el schema base, para reconstruir la DB de forma reproducible.**  
  **Criterios de aceptación:**
  - Existen tablas para `profiles`, `districts`, `categories`, `places`, `routes`, `media`, `sources`, `festivities/events`, `businesses/memberships`, `products/promotions`, `reservations`, `orders/order_items`, `order_events/receipts`, `couriers/payouts`, `payments/refunds`, `favorites/reviews/stamps`, `knowledge` y `audit_logs`, o la migration documenta explícitamente el subconjunto de Sprint 1.
  - Las restricciones corresponden al publication gate.
  - Las migraciones aplicadas no se editan.

- [ ] **Como administrador, quiero roles asignados de forma explícita, para controlar operaciones sensibles.**  
  **Criterios de aceptación:**
  - Los roles son Anónimo, Cliente, Comerciante, Repartidor, Editor y Administrador.
  - El rol se valida en servidor; no se confía en un campo del cliente.
  - Administrador requiere MFA para operaciones administrativas.

- [ ] **Como revisor de seguridad, quiero RLS deny-by-default, para evitar acceso accidental a datos privados.**  
  **Criterios de aceptación:**
  - Cada tabla tiene RLS habilitado.
  - No existe una policy `public` amplia sin justificación.
  - Cliente solo accede a sus datos; Comerciante solo a negocios asignados y órdenes autorizadas; Repartidor a datos mínimos; Editor no a pagos ni DNI.
  - Las policies usan `auth.uid()` y los claims de rol de forma explícita.

- [ ] **Como revisor de seguridad, quiero pruebas de RLS por rol, para demostrar aislamiento.**  
  **Criterios de aceptación:**
  - Las pruebas cubren select, insert, update y delete según el rol.
  - Un Cliente no puede leer ni modificar datos de otro Cliente.
  - Repartidor no obtiene dirección antes de la asignación.
  - Editor no obtiene pagos ni DNI.

- [ ] **Como desarrollador, quiero un deploy reproducible en Cloudflare Pages, para revisar cada build.**  
  **Criterios de aceptación:**
  - GitHub Actions ejecuta las validaciones antes del despliegue.
  - El deploy usa HTTPS.
  - No hay `service_role` key ni Gemini key en el bundle.

---

## Sprint 2 — Explorer, place detail, calendar y editor (semanas 5–6)

### Objetivo

Publicar el primer catálogo verificable y un flujo editorial que haga visible la diferencia entre contenido verificado y draft.

### Criterios de salida

- [ ] Explorer filtra por distrito, categoría y texto.
- [ ] Place detail muestra fuente, licencia, fecha de revisión y estado de verificación.
- [ ] Calendar muestra eventos verificados.
- [ ] Editor crea y revisa lugares, medios y eventos.
- [ ] Ningún lugar sin `source`, `review date`, `verified status` o medio con licencia puede publicarse.
- [ ] Las coordenadas no verificadas siguen en `NULL`.

### Historias de usuario

- [ ] **Como visitante, quiero explorar lugares por distrito y categoría, para encontrar una opción relevante.**  
  **Criterios de aceptación:**
  - Los filtros están disponibles en móvil y desktop.
  - Solo se muestran lugares `published`.
  - Un filtro sin resultados explica cómo limpiarlo.
  - La URL conserva el estado de filtros compartible.

- [ ] **Como visitante, quiero buscar un lugar por nombre, para llegar rápidamente a su detalle.**  
  **Criterios de aceptación:**
  - La búsqueda distingue coincidencia de subcadena simple cuando el volumen lo requiere.
  - No muestra contenido draft.
  - Loading, empty y error son distintos.

- [ ] **Como visitante, quiero ver el detalle completo de un lugar, para decidir si lo visitar.**  
  **Criterios de aceptación:**
  - Muestra descripción, distrito, categoría, `source`, `review date`, `verification status` y créditos de medios.
  - Si no hay coordenadas verificadas, lo explica y no dibuja un pin preciso.
  - No inventa horarios, precios, disponibilidad ni accesibilidad.

- [ ] **Como visitante, quiero ver una agenda de eventos y festividades, para planear una visita.**  
  **Criterios de aceptación:**
  - Las fechas y la zona horaria se muestran de forma comprensible.
  - Solo se muestran eventos con `source` y `review date`.
  - Un evento pasado se distingue sin alterar la fecha.

- [ ] **Como editor, quiero crear y editar lugares, para mantener el catálogo.**  
  **Criterios de aceptación:**
  - Guarda en `draft` por defecto.
  - La publicación se habilita solo al cumplir el gate.
  - Cada cambio relevante se registra en el registro de auditoría.

- [ ] **Como editor, quiero adjuntar medios con `source` y licencia, para cumplir el registro de assets.**  
  **Criterios de aceptación:**
  - Autor u origen, licencia y credit son obligatorios antes de aprobar un medio.
  - Un crop o edit genera un nuevo registro.
  - El asset se vincula con su fila en `docs/assets-licenses.md`.

- [ ] **Como editor, quiero revisar un lugar con checklist, para reducir publicaciones incorrectas.**  
  **Criterios de aceptación:**
  - La UI enumera los requisitos faltantes.
  - La transición a `published` se rechaza en backend si falta un requisito.
  - No se ofrece “aprobar todo” sin evidencia.

- [ ] **Como administrador, quiero revisar el registro de auditoría, para rastrear cambios administrativos.**  
  **Criterios de aceptación:**
  - Registra actor, acción, entidad, timestamp y metadatos before/after no sensibles.
  - El log no expone tokens, contraseñas ni documentos de identidad.

---

## Sprint 3 — Map, GPX, offline y AI guide (semanas 7–8)

### Objetivo

Hacer útil la ruta en campo y añadir un asistente que responde con fuentes, sin prometer capacidades que la PWA no garantiza.

### Criterios de salida

- [ ] El mapa muestra únicamente lugares con coordenadas verificadas.
- [ ] El mapa tiene alternativa en lista y navegación por teclado.
- [ ] GPX se valida antes de publicarse.
- [ ] El contenido público seleccionado funciona offline y explica su estado.
- [ ] La IA cita fuentes o declara que no tiene información verificada.
- [ ] Una beta de usuarios de Celendín puede completar los flujos principales.

### Historias de usuario

- [ ] **Como visitante, quiero ver lugares verificados en un mapa, para orientarme.**  
  **Criterios de aceptación:**
  - Solo aparecen marcadores con coordenadas verificadas.
  - El marcador, la categoría, el nombre del lugar y la fuente están disponibles en la lista equivalente.
  - El mapa no es la única forma de consultar la información.

- [ ] **Como visitante, quiero consultar un segmento de ruta verificado, para recorrerlo con contexto.**  
  **Criterios de aceptación:**
  - Distancia y duración solo aparecen después de la verificación.
  - Permisos y restricciones aparecen si fueron verificados.
  - No se fusionan segmentos en un itinerario sin comprobaciones de distancia y permisos.

- [ ] **Como editor, quiero importar un GPX, para documentar una ruta.**  
  **Criterios de aceptación:**
  - Se validan estructura, bounds y errores de parsing.
  - El archivo queda registrado como `source`.
  - Un GPX no verificado permanece en draft.

- [ ] **Como visitante, quiero acceder offline a contenido público que ya descargué, para consultar lugares sin señal.**  
  **Criterios de aceptación:**
  - El banner indica qué contenido está disponible y cuándo fue actualizado.
  - La app distingue el contenido almacenado en caché de los datos en vivo.
  - El navegador puede eliminar el almacenamiento; la app no promete permanencia.

- [ ] **Como visitante, quiero preguntar al asistente sobre un lugar verificado, para obtener una respuesta con respaldo.**  
  **Criterios de aceptación:**
  - Cada afirmación factual incluye su `source`.
  - Sin una fuente aplicable, responde que no tiene información verificada.
  - No recibe DNI, teléfonos, direcciones, órdenes ni datos de pago.

- [ ] **Como responsable de una fuente, quiero corregir un dato publicado, para mantener el catálogo vigente.**  
  **Criterios de aceptación:**
  - Puede reportar una corrección o un error.
  - El registro queda pendiente de revisión editorial.
  - La corrección genera una nueva `review date`.

- [ ] **Como responsable de producto, quiero una beta con usuarios de Celendín, para detectar fricción local.**  
  **Criterios de aceptación:**
  - Los participantes completan al menos una tarea turística y una consulta al asistente.
  - Se registran errores de comprensión, no solo preferencia estética.
  - La beta no publica contenido sin verificar.

---

## Sprint 4 — Businesses, promotions y requested reservations (semanas 9–10)

### Objetivo

Incorporar al comercio local con información verificable y un flujo de reserva solicitada, sin integrar pagos todavía.

### Criterios de salida

- [ ] Un Comerciante puede administrar solo los negocios asignados.
- [ ] Productos y promociones muestran vigencia y condiciones verificables.
- [ ] Un Cliente puede solicitar una reserva y seguir su estado.
- [ ] El límite piloto S/80 y 10 kg se aplica donde corresponda.
- [ ] Las hipótesis comerciales no aparecen como precios finales sin validación.

### Historias de usuario

- [ ] **Como Comerciante, quiero reclamar y administrar un negocio asignado, para mantener mi perfil actualizado.**  
  **Criterios de aceptación:**
  - El reclamo se autoriza en servidor.
  - Solo un Comerciante asignado accede al negocio, los productos y las promociones.
  - Los cambios anteriores se conservan en el registro de auditoría.

- [ ] **Como Comerciante, quiero publicar productos con precio y disponibilidad verificados, para recibir consultas.**  
  **Criterios de aceptación:**
  - Precio, stock y disponibilidad tienen metadatos de fuente y revisión.
  - No se heredan valores inventados de la semilla.
  - El vencimiento de una promoción es visible.

- [ ] **Como Comerciante, quiero crear una promoción, para comunicar una oferta vigente.**  
  **Criterios de aceptación:**
  - Define start, end, condiciones y alcance.
  - No puede solaparse sin una regla explícita o se invalida al cambiar las fechas.
  - Una promoción vencida no aparece como activa.

- [ ] **Como Cliente, quiero solicitar una reserva, para pedir un servicio o visita.**  
  **Criterios de aceptación:**
  - La solicitud incluye fecha, cantidad o datos mínimos estrictamente necesarios.
  - Se crea un estado inicial y una notificación en el flujo esperado.
  - El Cliente no ve datos de otros clientes.

- [ ] **Como Comerciante, quiero aceptar o rechazar una solicitud, para gestionar la capacidad real.**  
  **Criterios de aceptación:**
  - Solo el negocio asignado procesa su solicitud.
  - Cada cambio de estado genera un evento de orden o reserva auditable.
  - Un rechazo no requiere datos de pago.

- [ ] **Como responsable de producto, quiero validar los rangos comerciales con aliados, para ajustar sin romper la promesa.**  
  **Criterios de aceptación:**
  - Las pruebas se etiquetan claramente como hipótesis.
  - Se registra margen, disposición de pago y objeciones.
  - Ninguna hipótesis se presenta como precio público sin aprobación.

- [ ] **Como Cliente, quiero ver mis solicitudes, para conocer su estado.**  
  **Criterios de aceptación:**
  - Solo ve sus propias reservas.
  - Puede distinguir pending, accepted, rejected y completed.

---

## Sprint 5 — Orders, couriers, quotes y assignment (semanas 11–12)

### Objetivo

Completar el flujo de comercio y reparto con separación estricta de datos y control de capacidad.

### Criterios de salida

- [ ] Un Cliente puede crear una orden dentro del límite piloto.
- [ ] Un Comerciante solo ve órdenes de su negocio.
- [ ] Un Repartidor solo ve la orden asignada y recibe la dirección después de la asignación.
- [ ] Las cotizaciones y la asignación dejan un rastro de auditoría.
- [ ] No se implementa seguimiento continuo.

### Historias de usuario

- [ ] **Como Cliente, quiero crear una orden desde productos de un negocio, para comprar.**  
  **Criterios de aceptación:**
  - Revisa items, quantity y total antes de confirmar.
  - El piloto rechaza una compra superior a S/80.
  - No cobra ni marca como `paid` en este sprint.

- [ ] **Como Comerciante, quiero aceptar, preparar y despachar una orden, para gestionar el pedido.**  
  **Criterios de aceptación:**
  - Solo accede a órdenes de su negocio.
  - Cada transición de estado crea un `order_event`.
  - El estado visible se deriva del historial permitido.

- [ ] **Como Cliente, quiero conocer el costo de reparto y el estado del pedido, para recibirlo.**  
  **Criterios de aceptación:**
  - El costo se calcula en servidor.
  - La estimación se contrasta con el quote final.
  - No se muestran datos internos del repartidor.

- [ ] **Como Repartidor, quiero ver una lista mínima de entregas disponibles, para aceptar trabajo.**  
  **Criterios de aceptación:**
  - Solo ve el ID de la orden, el punto de recogida, la ventana de tiempo y el volumen de carga.
  - No recibe DNI, teléfono ni dirección completa antes de la asignación.
  - El peso máximo del piloto es 10 kg.

- [ ] **Como Repartidor, quiero aceptar una entrega, para recibir una asignación formal.**  
  **Criterios de aceptación:**
  - El servidor asigna una sola orden.
  - Después de la asignación, recibe los datos de entrega mínimos.
  - No puede ver otras órdenes del Cliente.

- [ ] **Como despachador, quiero ver cotizaciones y elegir repartidor, para coordinar la entrega.**  
  **Criterios de aceptación:**
  - La cotización muestra el punto de recogida, la distancia de destino, la tarifa y el estado.
  - La asignación registra el actor, el timestamp y la orden afectada.
  - No se usa GPS continuo como requisito.

- [ ] **Como Repartidor, quiero reportar una demora o imposibilidad de entrega, para resolver la orden.**  
  **Criterios de aceptación:**
  - El motivo se registra como `order_event`.
  - No expone detalles personales fuera de la orden asignada.
  - El estado de pago no se resuelve con esta actualización.

---

## Sprint 6 — Receipts, PIN, reconciliation y claims (semanas 13–14)

### Objetivo

Confirmar entregas y cerrar la operación con evidencia, sin convertir capturas de pantalla en prueba suficiente de pago.

### Criterios de salida

- [ ] La entrega se confirma con PIN one-time, hash server-side y límite de intentos.
- [ ] Una captura Yape/Plin queda como evidencia pendiente, nunca como pago `paid` confirmado.
- [ ] Los comprobantes son consistentes con la orden y sus eventos.
- [ ] La reconciliación separa montos pendientes, cobrados, reembolsados y en disputa.
- [ ] Las reclamaciones no exponen DNI ni datos de pago a roles indebidos.

### Historias de usuario

- [ ] **Como Cliente, quiero confirmar una entrega con un PIN temporal, para registrar la recepción.**  
  **Criterios de aceptación:**
  - El PIN se genera para una orden y un cliente.
  - El servidor almacena hash, no PIN plano.
  - El PIN expira, es de un solo uso y tiene límite de intentos.

- [ ] **Como Repartidor, quiero introducir el PIN recibido, para cerrar la entrega.**  
  **Criterios de aceptación:**
  - Solo la orden asignada acepta el PIN.
  - Un PIN incorrecto no revela información de otras órdenes.
  - Un PIN usado no puede reutilizarse.

- [ ] **Como Comerciante, quiero emitir un comprobante, para dejar constancia de la orden.**  
  **Criterios de aceptación:**
  - El comprobante se genera en el servidor desde la orden, sus ítems y sus eventos.
  - El total y la comisión son consistentes con la policy vigente.
  - El usuario sin autorización no lo descarga.

- [ ] **Como administrador, quiero reconciliar pagos, reembolsos y liquidaciones, para detectar diferencias.**  
  **Criterios de aceptación:**
  - Distingue la evidencia pendiente del pago confirmado.
  - Suma y clasifica por estado y período.
  - Toda corrección queda auditada.

- [ ] **Como Cliente, quiero registrar una reclamación por una orden, para pedir revisión.**  
  **Criterios de aceptación:**
  - Describe el problema y adjunta evidencia permitida.
  - No requiere enviar DNI por chat.
  - La reclamación no modifica el saldo hasta su revisión.

- [ ] **Como Administrador, quiero resolver una reclamación con trazabilidad, para cerrar la disputa.**  
  **Criterios de aceptación:**
  - Ve solo la evidencia necesaria según la policy de RLS.
  - La resolución, el actor y el timestamp quedan registrados.
  - Un reembolso sigue el estado de `payments/refunds`.

- [ ] **Como revisor de seguridad, quiero probar los límites de PIN y reclamaciones, para evitar reutilización y acceso cruzado.**  
  **Criterios de aceptación:**
  - Las pruebas cubren expiración, reutilización, orden incorrecta, demasiados intentos y rol incorrecto.
  - El límite de intentos se aplica en servidor.

---

## Sprint 7 — Passport, seasonal themes, performance, a11y y launch (semanas 15–16)

### Objetivo

Completar la experiencia de participante y preparar un lanzamiento verificable, sin convertir el showcase en una promesa de cobertura total.

### Criterios de salida

- [ ] Pasaporte, favoritos, reseñas y sellos funcionan con datos propios del Cliente.
- [ ] Los siete temas estacionales solo sobrescriben tokens y pasan contraste.
- [ ] LCP, INP y CLS cumplen objetivos en p75.
- [ ] La auditoría de accesibilidad no tiene violaciones críticas o serias en flujos críticos.
- [ ] La revisión legal de la Ley 29733 y su reglamento está documentada.
- [ ] La fecha de lanzamiento se decide con base en calidad y seguridad.

### Historias de usuario

- [ ] **Como Cliente, quiero guardar favoritos y registrar sellos, para construir un diario de visita.**  
  **Criterios de aceptación:**
  - Solo afecta al perfil del Cliente.
  - Un stamp se vincula a criterios de evidencia definidos.
  - RLS impide leer o editar el diario de otro Cliente.

- [ ] **Como Cliente, quiero publicar una reseña, para compartir una experiencia verificada.**  
  **Criterios de aceptación:**
  - Se registra con orden o visita verificable cuando el flujo lo requiera.
  - El estado de moderación es visible.
  - No se expone DNI ni datos de la orden en la reseña.

- [ ] **Como visitante, quiero ver un seasonal theme vigente, para sentir el contexto de la festividad.**  
  **Criterios de aceptación:**
  - Solo cambia tokens; navegación, acciones y layout no cambian.
  - El theme ganador entre solapamientos se decide por priority.
  - Imagen y credit aparecen juntos.

- [ ] **Como Administrador, quiero programar temas con revisión, para evitar paletas o assets incorrectos.**  
  **Criterios de aceptación:**
  - El registro contiene `theme_id`, `start`, `end`, `priority`, `tokens`, `image`, `credit` y `review`.
  - Un theme inactivo no altera la UI.
  - No se inyecta CSS ni scripts remotos.

- [ ] **Como revisor de rendimiento, quiero medir Core Web Vitals en condiciones representativas, para asegurar una carga aceptable.**  
  **Criterios de aceptación:**
  - Objetivos: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 en p75.
  - La estrategia de imágenes responsive reduce CLS.
  - La app shell y el contenido público se prueban con conexión inestable.

- [ ] **Como usuario de teclado o screen reader, quiero completar los flujos críticos, para operar la app sin depender del puntero.**  
  **Criterios de aceptación:**
  - Axe no reporta violaciones críticas o serias en rutas prioritarias.
  - El mapa tiene alternativa en lista.
  - El foco y la semántica de los diálogos son correctos.

- [ ] **Como responsable de producto, quiero un checklist de lanzamiento y un plan de rollback, para lanzar sin improvisar.**  
  **Criterios de aceptación:**
  - Cloudflare Pages, GitHub Actions, las copias de seguridad de Supabase y las pruebas de RLS están en verde.
  - La revisión legal está registrada.
  - El responsable de soporte, el proceso de incidentes y los criterios de rollback están asignados.
  - El showcase de Carnaval 2027 solo se anuncia si la validación y las pruebas permiten un lanzamiento seguro.

---

## M-ready: explícitamente fuera del MVP

Estos elementos no forman parte del MVP y no deben entrar por expansión no controlada:

| Out of MVP | Motivo / límite actual |
|---|---|
| Pagos integrados | El MVP usa solicitudes, cotizaciones, evidencia y reconciliación; no incluye checkout ni un proveedor real de pago. |
| Marketplace | El MVP no implementa una plataforma abierta multivenedor ni publicaciones públicas de terceros. |
| Apps nativas | La primera etapa es PWA. Capacitor solo se reevalúa con un requisito de negocio validado. |
| 3D | No hay escenas, modelos 3D ni experiencias 3D en el MVP. |
| Reproducción automática de audio | No se reproduce audio automáticamente; cualquier audio futuro requiere control explícito del usuario. |
| GPS en segundo plano | La PWA solo puede mostrar “last updated”; no se promete seguimiento continuo. |
| Seguimiento continuo de entregas | El Repartidor y el Cliente no reciben un flujo continuo de ubicación. |
| Medicamentos con prescripción | No se despachan medicamentos con prescripción hasta completar la revisión legal y contar con una farmacia autorizada. |

Además, quedan fuera del MVP: procesamiento de video en la nube, marketplace de plugins, gamificación con recompensas monetarias, integración de redes sociales como canal principal y el historial continuo de ubicación.

## Bloqueos y riesgos

| Riesgo | Impacto | Mitigación / responsable |
|---|---|---|
| Aún no existen 5 aliados disponibles | Alto: puede invalidar la red local y el modelo de marketplace | Sprint 0 registra acciones concretas; revisar la decisión de continuar antes de invertir en comercio. Responsable: Producto. |
| Contenido no verificado | Alto: riesgo de seguridad, legal y reputacional | Regla de publicación obligatoria, campos `source`, `license` y `reviewed_at`, y ninguna coordenada sin verificación de campo. Responsable: Editorial + Ingeniería. |
| Eviction del almacenamiento de la PWA | Medio: el contenido offline puede desaparecer | Mostrar el estado, usar una alternativa en línea, definir TTL de caché y ofrecer una descarga nueva; no prometer permanencia. Responsable: Frontend. |
| Cuota del nivel gratuito de Gemini desconocida | Medio: límite de coste o caída del asistente | Medir uso, caché y límites; usar el fallback “sin información verificada”; no enviar datos personales. Responsable: IA/Backend. |
| Supabase se pausa por inactividad | Alto: interrupción del backend | Revisar el plan y la inactividad, las copias de seguridad, la restauración y el monitoreo. Responsable: Backend/Ops. |
| Limitaciones de PWA en iOS | Medio: UX de instalación y push inconsistentes | Texto específico para “Add to Home Screen”, E2E en dispositivos iOS y no depender de push. Responsable: QA/Producto. |
| Expansión no controlada de temas estacionales | Medio: complejidad y comportamiento visual inconsistente | Los temas sobrescriben solo tokens; validar `priority`; no introducir código remoto ni diseños estacionales. Responsable: Diseño + Producto. |
| Revisión especial de la Ley 29733 pendiente | Alto: obligaciones sobre datos personales | Especialista legal antes del lanzamiento; minimización, consentimiento, retención y auditoría. Responsable: Producto/Legal. |
| Captura de Yape/Plin tratada como pago | Alto: pérdida y disputas | Solo evidencia pendiente; reconciliación separada; no marcar como pagado sin confirmación. Responsable: Comercio/Backend. |
| Copias locales de imágenes de Wikimedia | Medio: cambios de licencia, atribución o almacenamiento | Mantener origen, licencia y checksum; revisar la versión consultada y no publicar copias derivadas sin registrarlas. Responsable: Frontend/Editorial. |
| Teselas estándar de OpenStreetMap sin validar para producción | Medio: disponibilidad, política de uso o límites de caché | Revisar la política del servidor antes de producción, mantener la atribución de OSM y definir límites de caché. Responsable: Frontend/Ops. |
| Precio o comisión no validados | Medio: expectativa incorrecta y daño a la confianza | Presentarlos como hipótesis en las pruebas; no mostrarlos como precios vigentes. Responsable: Producto. |
| Dependencias de mapa, pago o proveedor de IA | Medio: caída o coste inesperado | Límites de adaptador, tiempos de espera, estado visible y fallback. Responsable: Ingeniería. |

## Definition of Done del backlog

- [ ] Criterios de aceptación completos y revisados.
- [ ] Historia demostrada en Review antes de pasar a Done.
- [ ] Lint, type-check, unit, integration, E2E y build verdes.
- [ ] RLS revisado cuando el cambio toca datos o roles.
- [ ] Estados empty, loading, error y offline cubiertos.
- [ ] Teclado, foco, tamaño del objetivo, etiquetas y axe verificados.
- [ ] Sin `any`, secretos, datos personales en registros ni ejecución remota de código.
- [ ] Sin datos inventados; todo contenido público cumple ADR 0003.
- [ ] Assets y licencias registrados; recortes y ediciones documentados.
- [ ] Migración y reversión documentadas cuando aplican.
- [ ] Documentación, ADR, changelog e informe de sprint actualizados.
