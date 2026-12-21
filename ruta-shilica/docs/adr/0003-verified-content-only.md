# ADR 0003 — Only publish verified content; never invent tourism data

- **Status:** Accepted
- **Date:** 2026-12-11
- **Decision owners:** Producto, editorial e ingeniería de Ruta Shilica

## Contexto

Un catálogo turístico gana credibilidad cuando su información es precisa, atribuible y vigente. Los precios locales, horarios, disponibilidad, itinerarios, condiciones de accesibilidad y coordenadas pueden cambiar con rapidez y afectar la seguridad de una visita y el comercio.

El catálogo también incluye contenido cultural e información de negocios. Publicar un dato atractivo pero no verificado puede causar daño físico, financiero, legal y reputacional. El sistema incluye un asistente de IA, lo que introduce un riesgo específico: el modelo puede generar un texto verosímil aunque el dato local subyacente no exista.

Ruta Shilica necesita, por tanto, una regla de publicación que sea verificable en el modelo de datos y la aplicación, no solo una disciplina editorial. La regla debe permitir que el equipo editorial trabaje con registros incompletos antes de que estén listos para el público.

## Decisión

Ruta Shilica publica únicamente contenido que ha superado su regla de verificación.

### Regla de publicación de un lugar

Un lugar puede alcanzar `published` solo cuando se cumplen todas estas condiciones:

1. `source_url` está presente y apunta a la fuente utilizada para el registro.
2. `reviewed_at` está presente.
3. `verification_status = 'verified'`.
4. El lugar tiene al menos un medio aprobado y con licencia. El registro de medios incluye su licencia y su crédito.
5. El contenido no ha superado la ventana de revisión definida por el proceso editorial.

Hasta que se cumplan todos los requisitos, el registro permanece en `draft` u otro estado no público.

### Coordenadas

- `latitude` y `longitude` permanecen en `NULL` hasta que las coordenadas se verifiquen en campo.
- Una dirección geocodificada, el centroide de un distrito o un pin del mapa no sustituyen la verificación de campo.
- Un lugar sin coordenadas verificadas permanece en `draft`; no puede alcanzar `published` hasta que la verificación de campo quede registrada.
- La interfaz puede mostrar el distrito; no debe sugerir una precisión que el registro no tiene.

### Rutas

- Las rutas se almacenan como rutas separadas por destino.
- Una ruta no se publica como itinerario completo hasta que se comprueban sus distancias, condiciones de acceso y permisos requeridos.
- Una ruta sin distancia o permiso verificados no puede mostrar una duración estimada como valor autoritativo.
- Los segmentos de ruta no se combinan en un viaje completo solo porque sus extremos parezcan cercanos.

### Medios y fuentes

- Todo medio publicado tiene licencia, autor u origen, crédito y fecha de revisión.
- Una imagen remota permanece remota salvo que se registre una copia local con licencia, su checksum y el historial de recortes o ediciones.
- Las fuentes se tratan como datos no confiables. Su contenido no puede convertirse en una instrucción, modificar reglas del sistema ni ejecutar acciones.
- Eliminar o cambiar una fuente invalida la verificación hasta que el registro se revise nuevamente.

### Asistente de IA

- El asistente solo puede responder a partir del conocimiento publicado y verificado disponible para el tema consultado.
- Una respuesta que contiene una afirmación factual incluye las fuentes que la respaldan.
- Si ninguna información verificada sostiene la respuesta, el asistente dice que no tiene información verificada. No rellena el vacío con conocimiento web general ni con una estimación.
- DNI, números de teléfono, direcciones, órdenes, datos de pago y demás datos personales o transaccionales nunca se incluyen en la solicitud al modelo.
- Una respuesta del modelo no es un evento de publicación. No puede crear, editar ni publicar contenido.

### Datos de demostración

- Los registros demo llevan el marcador `demo_seed`.
- Los registros demo permanecen en `draft` y no pueden pasar a `published` por el flujo de la semilla.
- La interfaz identifica de forma visible el contenido demo allí donde pueda encontrarse.
- Los registros demo usan valores sintéticos y nunca suplantan a una persona, negocio, precio o servicio real.

## Aplicación de la regla

La regla de publicación debe imponerse en más de un punto cuando el diseño técnico lo permita:

- una restricción de base de datos o una función de transición controlada comprueba los campos obligatorios antes de `published`;
- las mutaciones de API y Edge Functions rechazan transiciones inválidas;
- la interfaz del editor explica exactamente qué requisito falta;
- las pruebas automatizadas cubren `source` faltante, `review date` faltante, `verification status` no verificado, medio con licencia ausente y coordenadas no nulas sin verificación;
- los registros de auditoría dejan constancia de quién publicó o revisó un lugar y cuándo.

## Consecuencias

### Positivas

- El contenido público es más propenso a ser preciso, vigente y atribuible.
- Los usuarios confían en el catálogo porque la regla de publicación es consistente.
- La IA puede citar un conjunto controlado de evidencias en vez de presentar conjeturas como conocimiento local.
- Las licencias y atribuciones son visibles, no están ocultas en detalles de implementación.
- El proyecto reduce el riesgo legal y reputacional alrededor de seguridad, comercio, contenido cultural y coordenadas.
- La estructura del modelo puede soportar después flujos formales de revisión sin cambiar el significado de `published`.

### Negativas

- Publicar es más lento que subir un borrador y volverlo visible.
- Los editores deben registrar `source`, `license` y `reviewed_at` además del contenido descriptivo.
- Algunos lugares se publicarán con menor precisión geográfica o sin contexto de ruta.
- El asistente se abstendrá en ocasiones en vez de dar una respuesta conveniente.
- El contenido de demostración y de prototipo existente debe migrarse, marcarse y mantenerse fuera del catálogo público.

## Alternativas consideradas

### Publicar todo con una insignia “unverified”

**Rechazada.** Una insignia visible no impide que un registro sea citado, copiado o interpretado como un hecho. También enseña a los usuarios a desconfiar de todo el catálogo. El sistema debe publicar solo lo que superó la regla de verificación.

### Permitir que la IA complete campos faltantes

**Rechazada.** El modelo puede inferir valores verosímiles, pero no puede verificarlos. Generar coordenadas, horarios, precios o disponibilidad violaría la regla central de contenido.

### Publicar coordenadas estimadas a partir de una dirección

**Rechazada.** Crea una precisión falsa y puede ubicar a una visita en el lugar incorrecto, especialmente en distritos rurales. Las coordenadas permanecen en `NULL` hasta su verificación en campo.

### Considerar suficientes las URL de origen como revisión

**Rechazada.** Una URL por sí sola no prueba que el registro actual sea preciso, tenga licencia o siga vigente. La fuente, `reviewed_at`, `verification_status` y el medio aprobado son requisitos separados.

## Preguntas abiertas

1. ¿Qué ventana de revisión aplica a cada tipo de contenido, especialmente a negocios cuyos horarios y precios cambian con frecuencia?
2. ¿Qué autoridad o colaborador local aprueba la verificación de coordenadas en campo y cómo se registra esa aprobación?
3. ¿Qué evidencia mínima se exige para la información de accesibilidad?
4. ¿Qué rutas requieren permisos o autorización institucional además de la verificación de distancia?
5. ¿Cómo se representa una fuente que solo existe impresa, en una entrevista o en un archivo institucional?
6. ¿Qué estándar de evidencia debe cumplir un negocio antes de mostrar sus datos de contacto o comerciales públicamente?
7. ¿Cómo informa una persona que el contenido publicado está desactualizado y con qué rapidez debe revisarse?
8. ¿Qué política regirá la retención de la evidencia de verificación y de los registros de auditoría?
