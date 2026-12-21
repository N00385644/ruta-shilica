# Ruta Shilica — Design System

## 1. Principios

Ruta Shilica se presenta como una guía editorial de Celendín, no como una plantilla genérica de mercado. La interfaz debe reconocer el territorio sin convertir sus símbolos en decoración vacía.

1. **Editorial, no genérica.** La composición prioriza fotografía real, jerarquía tipográfica y contexto local. No se usan dos tarjetas repetidas como única estructura visual.
2. **Sin degradados morados.** La paleta evita el morado y los gradientes de producto genérico. Los fondos y acentos salen de los tokens definidos.
3. **Un acento por sección.** Cada sección elige un color de acento; no se acumulan teja, verde, oro y cielo en una misma composición.
4. **La fotografía guía la composición.** Una imagen real, con licencia y crédito vale más que una ilustración decorativa. No se usan fotografías genéricas como sustituto de un lugar de Celendín.
5. **Menos tarjetas, más composición.** Se usan bloques editoriales, listas, separadores y composiciones basadas en fotografía. Las tarjetas se reservan para elementos comparables o repetibles.
6. **La confianza es parte del diseño.** Fuente, fecha de revisión, licencia y estado de verificación se muestran cuando aportan contexto. “Sin fuente” no se disimula.
7. **La cultura se consulta.** Los patrones se revisan con las personas y comunidades correspondientes antes de convertirse en lenguaje oficial.
8. **La interfaz funciona sin conexión.** Las acciones esenciales explican su estado; la experiencia no simula datos que no tiene.

## 2. Colour tokens

Todos los colores se exponen como propiedades personalizadas CSS desde `src/styles`. Tailwind consume esas variables; los valores de los temas estacionales solo pueden sobrescribir tokens existentes, nunca introducir un conjunto nuevo de estilos.

| Token | Hex | Role | Contrast notes |
|---|---|---|---|
| `--color-azul-eden` | `#174A80` | Marca, navegación, CTA principal | Alto contraste sobre blanco; el texto blanco sobre Azul Edén es el CTA principal. No usar Azul Edén como texto principal sobre Cielo shilico sin comprobar contraste. |
| `--color-cielo-shilico` | `#79BCE2` | Fondos de cielo, mapa y superficies informativas | No usar como texto sobre blanco; usar `--color-text` o Azul Edén. |
| `--color-blanco-toquilla` | `#F7F3E9` | Texto y acentos claros sobre superficies oscuras (hero, pie) | Ya no es el fondo global; sobre superficies oscuras mantiene alto contraste. |
| `--color-bg` | `#E2F0FB` | Fondo editorial: celeste del cielo del Edén | Texto `--color-ink` 12.8:1; `--color-muted` 5.5:1; `--color-primary` 7.8:1; `--color-accent` 4.6:1. |
| `--color-paja-natural` | `#CBB68B` | Patrones, bordes y separadores | Decorativo por defecto; no usar como texto. |
| `--color-verde-campina` | `#3D6548` | Naturaleza, contexto documental y acentos de entorno | Usar con contraste suficiente; no como color único para comunicar estado. |
| `--color-teja-andina` | `#A65336` | Patrimonio, historia y detalles editoriales | Texto normal sobre blanco: 4.9:1 según la medición de referencia del plan. Verificar el resultado final si se usa en tipografía pequeña. |
| `--color-chocolate` | `#513025` | Sabores y comercio | Alto contraste sobre blanco; apta para texto y superficies oscuras. |
| `--color-oro-del-carmen` | `#D6AD54` | Acentos y festividades | **No usar como texto sobre fondos claros sin comprobar contraste.** Oro sobre blanco es aproximadamente 2.0:1 y no cumple 4.5:1 para texto normal. |
| `--color-text` | `#242925` | Texto principal, etiquetas y contenido | Alto contraste sobre blanco y Blanco toquilla. |
| `--color-surface` | `#FFFFFF` | Superficies de componentes y tarjetas | Usar con borde o elevación para separar del fondo cuando sea necesario. En `tokens.css` la superficie es `#FBFDFF` (blanco nube) para no despegarse del cielo. |
| `--color-muted` | `#4C6172` | Texto secundario sobre fondo o superficie | 5.5:1 sobre `#E2F0FB`; 6.3:1 sobre `#FBFDFF`. |
| `--color-line` | `#CFE0EE` | Bordes y separadores sobre fondo claro | Decorativo; el borde no sustituye el contraste del texto. |

Este documento define el contrato canónico. La implementación actual de `src/styles/tokens.css` usa nombres abreviados (`--color-eden`, `--color-ink`, `--color-line`) y valores distintos para superficie y radios. Debe reconciliarse con este contrato antes de declarar cumplida la implementación visual.

Reglas de contraste:

- WCAG 2.2 AA es el objetivo: 4.5:1 para texto normal y 3:1 para texto grande y componentes.
- Oro del Carmen y Paja natural son acentos, no colores de texto por defecto.
- Un tema estacional puede cambiar el valor de un token, pero la revisión de contraste es obligatoria antes de aprobarlo.
- Nunca se comunica estado solo por color; se añade texto, forma o icono.

## 3. Typography scale

Las fuentes se sirven localmente como WOFF2 mediante `@fontsource-variable/*`.

| Element | Font | Weight | Mobile | Desktop | Line height | Notes |
|---|---|---:|---:|---:|---:|---|
| H1 | Fraunces | 600 | 36–48 px | 56–72 px | 1.05–1.15 | Marca, portada y decisión editorial principal |
| H2 | Fraunces | 600 | 26–32 px | 32–40 px | 1.15–1.25 | Secciones y títulos de página |
| H3 | Fraunces | 600 | 20–24 px | 22–28 px | 1.2–1.35 | Subsecciones y títulos de detalle |
| H4 / eyebrow | Source Sans 3 | 600 | 14–16 px | 14–16 px | 1.3 | Etiquetas, metadatos y navegación secundaria |
| Body | Source Sans 3 | 400 | 16 px | 16–18 px | 1.5 | Texto de lectura general |
| Body emphasis | Source Sans 3 | 600 | 16 px | 16–18 px | 1.5 | Datos que requieren énfasis sin ser H3 |
| Caption | Source Sans 3 | 400 | 13–14 px | 13–14 px | 1.4 | Créditos, fuentes y metadatos no críticos |
| Button / label | Source Sans 3 | 600 | 15–16 px | 15–16 px | 1.2 | Etiquetas de botones e iconos |

Reglas:

- Un H1 por vista. Los niveles de encabezado no se saltan.
- Los títulos usan `text-wrap: balance`; el cuerpo del texto usa `text-wrap: pretty` cuando el navegador lo soporta.
- Fraunces se usa para identidad y contenido editorial, no para párrafos de interfaz.
- Source Sans 3 se usa para interfaz y cuerpo del texto. El tamaño mínimo es 16 px para el cuerpo; los pies de imagen no contienen acciones únicas.
- El texto de usuario o contenido dinámico no se fuerza a mayúsculas.

## 4. Spacing scale

| Token | Value | Uso típico |
|---|---:|---|
| `--space-1` | 4 px | Ajuste entre icono y etiqueta, separaciones mínimas |
| `--space-2` | 8 px | Separación entre elementos relacionados |
| `--space-3` | 12 px | Relleno interno pequeño, separación de formulario |
| `--space-4` | 16 px | Relleno de controles, separación de contenido |
| `--space-6` | 24 px | Separación entre grupos, relleno de tarjeta |
| `--space-8` | 32 px | Separación de secciones |
| `--space-12` | 48 px | Bloques editoriales y ritmo vertical |
| `--space-16` | 64 px | Separación mayor de sección y diseño de escritorio |

No se usan valores arbitrarios fuera de la escala. Un caso excepcional se documenta en el componente y no altera la escala global.

## 5. Radius, border y elevation

### Radius

| Token | Value | Uso |
|---|---:|---|
| `--radius-sm` | 8 px | Chips, etiquetas, campos compactos, marcadores pequeños |
| `--radius-md` | 12 px | Valor por defecto de botones, campos, tarjetas y paneles |
| `--radius-lg` | 16 px | Tarjetas editoriales, diálogos y superficies grandes |
| `--radius-full` | 9999 px | Solo avatares, indicadores e insignias circulares |

### Border

- Borde por defecto: 1 px.
- Usa tokens semánticos (`--color-border`) o Paja natural con la opacidad definida por el componente.
- Un borde de 2 px se reserva para el foco visible o estados de error que no pueden expresarse solo con color.
- El borde no reemplaza el contraste del texto.

### Elevation

- `level-0`: sin sombra; se apoya en borde y superficie.
- `level-1`: sombra discreta para menús, desplegables y hojas inferiores; no produce efecto neón.
- `level-2`: sombra media para modales y avisos persistentes.
- Las sombras se mantienen neutras y de baja opacidad. No se usan brillos, sombras púrpuras ni degradados.

## 6. Component inventory

Todos los componentes interactivos tienen un objetivo táctil mínimo de 48 × 48 px, foco visible y estados explícitos. En la implementación actual, `Button` con tamaño `sm` y `.rs-nav-link` usan 44 px; esa divergencia debe corregirse para cumplir este contrato.

| Component | Sizes | Variants | Required states | Notes |
|---|---|---|---|---|
| Button | `md` 48 px; `lg` 56 px | primary, secondary, ghost, danger | default, hover, focus-visible, active, disabled, loading | Primary usa Azul Edén; loading conserva el ancho y anuncia el progreso. El icono siempre va acompañado de una etiqueta. |
| Field | 48 px mínimo | default, search | default, hover, focus-visible, filled, disabled, error | Etiqueta visible, ayuda y error asociados; no se usa el placeholder como etiqueta. |
| Select | 48 px mínimo | default, variante visual compacta con área táctil de 48 px | default, hover, focus-visible, open, disabled, error | Implementación con elemento nativo o listbox accesible; teclado completo. |
| Editorial card | Medio 16:10 o 4:3; cuerpo 24–32 px | place, business, event | default, hover solo si es enlace, focus-visible, missing-media | Fotografía real con licencia; no se usa si no hay medio aprobado. |
| Bottom sheet | móvil; máximo 90 vh; relleno 16–24 px | detail, filter, checkout | opening, open, focus-trapped, dragging, closing | Cierre con Escape; el foco vuelve al disparador. Respetar safe area. |
| Modal | máximo 640 px; relleno 24–32 px | confirm, form | opening, open, focus-trapped, loading, error, closing | Para una decisión concentrada; una tarea larga usa una página u hoja inferior. |
| Toast | mínimo 288 px; ancho máximo 480 px | info, success, warning, error | entering, visible, dismissible, expiring | Los errores no expiran por defecto. No contiene la única acción crítica. |
| Skeleton | bloque, línea, medio | específico del contenido | loading | No imita texto real con contenido inventado; `aria-hidden` cuando el estado se anuncia fuera. |
| Offline banner | ancho completo; 48 px mínimo | offline, update-ready | hidden, visible, actionable | Informa caché y última actualización; no oculta navegación crítica. |
| Accessible map | mínimo 320 px; lista equivalente | explore, detail | loading, ready, error, no-permission | Alternativa de lista por teclado; los marcadores tienen nombre y estado. |
| Marker | 32–40 px visual | category, selected, cluster | default, focus-visible, selected, cluster | El color nunca es el único indicador; el tooltip y la lista muestran la categoría. |
| Credit chip | 24–32 px visual; área táctil de 48 px | photo, map, typography | default, focus-visible | Muestra autor, licencia y enlace; abre el detalle del crédito. |
| Empty state | máximo 480 px | no-results, no-permission, offline, error | ready | Título, explicación, acción opcional; sin fotografía genérica. |

## 7. Iconography

- **Lucide** se usa para controles: menú, cerrar, buscar, filtro, favorito, volver, más, ubicación, offline y advertencia.
- Las ilustraciones de cultura son propias y requieren revisión cultural; no se usan como botones de icono genéricos.
- Todo botón de icono tiene `aria-label`; cuando la acción no es obvia, la etiqueta se acompaña de texto visible.
- Los iconos decorativos usan `aria-hidden="true"` y `focusable="false"`.
- Trazo nominal: 2 px a 24 px; se reduce a 1.5 px solo cuando la composición lo exige.
- No se usan iconos de otras marcas para simular funciones propias.
- Los marcadores del mapa combinan forma, color y etiqueta; el color no es el único indicador.

## 8. Imagery rules

- Solo fotografías reales, con licencia y registradas en `docs/assets-licenses.md`.
- Formatos de producción: AVIF y WebP; la alternativa de compatibilidad solo se usa cuando el navegador lo requiere. Las fotografías locales actuales son JPEG y aún no se han convertido a esos formatos.
- `srcset` y `sizes` para imágenes adaptables; nunca se descarga la versión de escritorio en móvil.
- Toda imagen tiene `width` y `height` explícitos o `aspect-ratio` para evitar CLS.
- `alt` describe la función de la imagen en contexto. `alt=""` solo para elementos decorativos.
- Los créditos se muestran en la ficha del medio o mediante `Credit chip`; no se ocultan en un tooltip.
- Las imágenes remotas de Wikimedia no se almacenan localmente sin registrar una nueva versión y su checksum.
- No se usan fotografías genéricas como sustituto de un lugar real. Si no existe fotografía con licencia, la superficie queda vacía o usa un patrón propio autorizado.
- El contenido generado por IA no se presenta como fotografía documental de un lugar.

## 9. Patterns

Los patrones son recursos gráficos con soporte de `currentColor` o tokens, siempre sutiles y sin competir con el texto.

| Pattern | Origen visual | Uso | Restricción |
|---|---|---|---|
| Toquilla weave | Textura de tejido | Fondos editoriales y separadores | Solo trazo geométrico; validar que no atribuya un patrón a otra comunidad. |
| Arcos y domos | Arquitectura local | Encabezados y bloques culturales | No reproducir un monumento concreto como adorno genérico. |
| Traza urbana | Trazado urbano | Fondos de mapa o secciones de guía | Muy tenue; no parecerá un plano exacto. |
| Curvas topográficas | Relieve | Explorer y zonas naturales | No comunicar rutas verificadas; un patrón no es un mapa. |

### Cielo del Edén y estela de pintura

- **Cielo del Edén como fondo global.** El fondo editorial es un cielo azul con nubes suaves (`src/styles/sky.css` + `SkyBackdrop`), no un plano crema. La capa es fija, decorativa, `aria-hidden`, no captura punteros y vive detrás del contenido (`z-index` negativo). Su escala va de `#D9EDFB` a `#FCFDFF`: incluso el extremo más saturado mantiene ≥4.5:1 con `--color-muted` (5.4:1) y `--color-accent` (4.5:1), de modo que el texto que pasa sobre ella al hacer scroll sigue cumpliendo AA. Las secciones editoriales usan fondo transparente; solo las tarjetas, hojas y el hero oscuro tienen superficie propia.
- **Estela de pintura con el cursor.** Al mover el ratón sobre el cielo, `SkyPaint` deja manchas de acuarela en azules de la paleta (cielo shilico, Azul Edén, noche andina) que se difuminan solas. No se dibuja ningún pincel ni icono: solo pintura. El lienzo está detrás del contenido, es `aria-hidden`, no intercepta eventos, solo responde a puntero de ratón y se desactiva con `prefers-reduced-motion`, Data Saver, pestañas ocultas, pantallas táctiles y `forced-colors`. Nunca se coloca pintura sobre texto ni controles.

Reglas:

- Los patrones no se usan como adorno de “cultura” genérica.
- Cada patrón requiere revisión cultural antes de aprobarlo para uso público.
- Nunca se usan adornos de otras comunidades.
- Con Data Saver o `prefers-reduced-motion`, los patrones animados se desactivan.

## 10. Seasonal themes

Un tema cambia únicamente tokens. Mantiene la misma navegación, jerarquía, acciones, estados, componentes, mensajes y orden.

| `theme_id` | Palette | Tokens/roles affected |
|---|---|---|
| `clasico` | `#174A80` / `#79BCE2` / `#F7F3E9` | Marca, cielo y fondo editorial |
| `carnaval` | `#185DA5` / `#F2B632` / `#C84057` / `#329B8A` | Marca, festividad, acento y naturaleza contextual |
| `semana-santa` | `#483653` / `#957C9B` / `#F7F3E9` | Marca, superficie y fondo editorial |
| `virgen-del-carmen` | `#102C53` / `#D6AD54` / `#F7F3E9` | Marca, acento y fondo editorial |
| `corpus-christi` | `#F7F3E9` / `#3D6548` / `#D6AD54` | Fondo, naturaleza y acento |
| `fiestas-patrias` | `#A52232` / `#FFFFFF` | Marca y superficie |
| `navidad` | `#244A38` / `#D6AD54` / `#8D3830` | Naturaleza, acento y patrimonio |

Desde la renovación del cielo, todos los temas usan `--color-bg: #E2F0FB`; los temas siguen cambiando marca, acento y cielo, nunca la estructura ni el contraste.

### Persistencia de un tema

El registro de una festividad o tema vive en la tabla `festivities/events` y se versiona mediante migration. La forma mínima es:

```text
theme_id      text        Identificador estable; uno de los siete ids anteriores
start         timestamptz Inicio de vigencia; fecha/hora con timezone de la regla
end           timestamptz Fin de vigencia
priority      integer     Mayor valor gana entre temas activos simultáneos
tokens        jsonb       Mapa de sustituciones de tokens existentes; sin CSS ni scripts
image         text        Referencia a recurso propio o con licencia; admite NULL
credit        text        Autor, licencia y referencia de atribución; admite NULL
review        jsonb       reviewed_at, reviewed_by y resultado de revisión
```

Reglas de vigencia:

1. Un tema está activo cuando `start <= now < end`.
2. Si hay varios temas activos, gana el de mayor `priority`.
3. Dos temas activos no pueden compartir `priority`; una validación de migration o prueba lo rechaza.
4. El resolvedor aplica un único conjunto final de tokens. No mezcla paletas de dos temas.
5. `tokens` solo acepta claves del registro de tokens. Un valor desconocido se rechaza.
6. `review.reviewed_at` debe existir antes de activar el tema.
7. `image` y `credit` deben llegar juntos cuando la imagen se use.
8. No se descarga ni ejecuta código remoto. Un tema solo puede cambiar valores de tokens ya compilados.

La implementación actual usa el enum `SeasonPriority` y devuelve la primera festividad verificada dentro de su rango; todavía no resuelve solapamientos mediante una prioridad numérica ni activa temas desde la base de datos.

## 11. Motion

| Interaction | Duration | Properties |
|---|---:|---|
| Microinteraction | 120–200 ms | `transform`, `opacity` |
| Panel, sheet o modal | 220–300 ms | `transform`, `opacity` |
| Toast | 180–240 ms | `transform`, `opacity` |

- Se animan solo `transform` y `opacity`; no se animan `width`, `height`, `top` ni `left`.
- `prefers-reduced-motion: reduce` elimina desplazamientos, paralaje y ciclos; los cambios de estado aparecen sin transición o con opacidad mínima.
- Data Saver y las pestañas ocultas suspenden animaciones y trabajo no prioritario.
- La animación no bloquea la entrada ni oculta el resultado final.
- El atlas visual inclina y revela su marco al entrar en pantalla en navegadores compatibles. La separación de sus planos responde al control «Vista en capas». Con movimiento reducido el cambio de estado es inmediato. Data Saver suprime la entrada animada.
- El mirador Cristo Redentor tiene un ciclo de nubes de 13 segundos, enmascarado al cielo de la foto. Una pausa compartida detiene el ciclo en todas las vistas. El movimiento reducido usa la foto fija, y el ciclo se suspende fuera de pantalla, con Data Saver y cuando la pestaña está oculta.
- Las nubes del fondo derivan muy despacio (110–165 s, solo `transform`). La estela de pintura del cursor decae por fotograma y se limpia a los ~5 s de inactividad; con movimiento reducido, Data Saver o pestaña oculta no se pinta nada.

## 12. Accessibility

- Objetivo WCAG 2.2 AA.
- Contraste: 4.5:1 para texto normal, 3:1 para texto grande y controles.
- Foco visible con contraste suficiente y offset consistente.
- Orden de tabulación y regiones semánticas predecibles; los modales y las hojas inferiores atrapan y devuelven el foco.
- Teclado completo para mapa, filtros, menús, formularios y diálogos.
- Objetivo táctil mínimo de 48 × 48 px.
- Etiquetas de texto visibles para acciones; los iconos solos requieren un nombre accesible inequívoco.
- El mapa tiene alternativa en lista, texto y navegación por teclado.
- Las regiones dinámicas solo anuncian cambios relevantes; no se anuncian actualizaciones del esqueleto de carga.
- Errores y confirmaciones se anuncian de forma programática.
- Textos ampliados a 200% y reflujo sin pérdida de contenido.
- `prefers-reduced-motion`, Data Saver y `prefers-contrast` están contemplados.
- Cada tema estacional pasa una comprobación de contraste antes de publicarse.
- Las imágenes de contenido real requieren `alt`; las decorativas se ocultan a la tecnología de asistencia.

La implementación cubre `prefers-reduced-motion`, `forced-colors` y Data Saver en el cielo, las nubes y la estela de pintura. El lienzo de pintura y las nubes son decorativos (`aria-hidden`) y quedan detrás del contenido, por lo que no alteran el orden de tabulación ni la lectura con tecnologías de asistencia.

## 13. Logo usage

### Símbolo funcional

El símbolo de Ruta Shilica combina:

- montañas;
- la silueta de la iglesia del Carmen;
- un sol;
- un camino;
- un sombrero de toquilla.

Reglas:

- Cuatro colores planos: Azul de marca, Blanco toquilla, Paja natural y Oro del Carmen. Las variantes pueden usar blanco o texto para fondos oscuros.
- Sin sombras, brillos, degradados, biselados ni efectos 3D.
- La silueta debe ser legible a 32 × 32 px.
- El símbolo no se deforma, no se inclina y mantiene su área de protección.
- No se altera la proporción de las montañas, la iglesia, el sol, el camino o el sombrero.
- No se usan colores de un tema estacional sobre el símbolo oficial.

### Exports requeridos

| Export | Uso | Estado |
|---|---|---|
| SVG | Web, app shell y documentos | Creado en `public/logo-ruta-shilica.svg`; revisión cultural pendiente |
| PNG 192 × 192 | Manifest PWA | Creado en `public/pwa-192x192.png`; revisión cultural pendiente |
| PNG 512 × 512 | Manifest PWA e instalación | Creado en `public/pwa-512x512.png`; revisión cultural pendiente |
| PNG maskable 512 × 512 | Maskable icon Android | Creado en `public/pwa-maskable-512x512.png`; revisión cultural pendiente |
| Monochrome SVG | Favicon monocromático y superficies de color | Pendiente |
| SVG invertido | Superficies oscuras | `public/logo-ruta-shilica-invertido.svg` |

El logo final requiere revisión cultural antes de aprobarlo. `public/favicon.svg` ya deriva del símbolo de Ruta Shilica; `public/icons.svg` es un sprite de la plantilla y no pertenece a la identidad del producto.
