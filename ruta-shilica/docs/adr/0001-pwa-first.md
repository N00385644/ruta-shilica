# ADR 0001 — Adopt a PWA instead of a native Android-first app for the first stage

- **Status:** Accepted
- **Date:** 2026-12-11
- **Decision owners:** Producto e ingeniería de Ruta Shilica

## Contexto

El plan original, versión 1.0, priorizaba una aplicación Flutter con Android primero. Esa alternativa implicaba distribución mediante tiendas de apps, gestión de lanzamientos móviles y una aplicación cliente antes de que el producto hubiera validado demanda con visitantes, negocios locales y aliados en Celendín.

Varias condiciones hacen que un lanzamiento nativo primero no sea adecuado para la primera etapa:

- Las tiendas de apps introducen tarifas y procesos de revisión antes de validar la hipótesis comercial.
- La publicación en Play Store agrega burocracia, requisitos de cuenta y coordinación de lanzamientos.
- La base de dispositivos instalados es fragmentada; una estrategia web primero puede llegar a las personas mediante un enlace o código QR sin instalación previa.
- El equipo necesita validar el catálogo, el flujo de comercio y la participación local con un objetivo de infraestructura de S/0 en la etapa inicial.
- El producto debe funcionar en un contexto turístico donde una persona descubre la aplicación rápidamente, comparte un lugar o una ruta y vuelve más tarde.

Una Progressive Web App ofrece un punto de entrada instalable, URLs compartibles y una ruta hacia el uso offline, al conservar la misma base de código y el mismo modelo de despliegue que el producto web.

Esta decisión no niega el valor de las capacidades nativas. Cambia el orden en que se evalúan.

## Decisión

Ruta Shilica lanza su primera etapa como una Progressive Web App instalable, construida con React, TypeScript y Vite.

1. La aplicación se entrega por HTTPS y es instalable desde los navegadores compatibles.
2. El acceso se realiza mediante enlace o código QR; la instalación es opcional y no bloquea el uso.
3. El service worker y el app shell proporcionan la base para el comportamiento offline. El modelo offline debe declarar explícitamente qué se almacena en caché y qué no.
4. El frontend se despliega en Cloudflare Pages. GitHub Actions gestiona la integración y el despliegue continuos.
5. Capacitor puede incorporarse más adelante si una necesidad de negocio validada hace necesarias las capacidades exclusivas de una app nativa.
6. El primer candidato de capacidad nativa es el rastreo GPS confiable en segundo plano. La interfaz PWA siempre debe mostrar la hora de la última actualización de ubicación y no debe prometer rastreo continuo en segundo plano.
7. La publicación en tiendas de apps queda fuera del alcance de la primera etapa.

## Consecuencias

### Positivas

- No se requiere pagar una tarifa de tienda de apps ni pasar por la revisión de Play Store para la primera etapa de validación.
- Un enlace o código QR permite llegar de inmediato a un visitante o negocio.
- Las actualizaciones se entregan con el despliegue web, sin esperar una revisión de tienda.
- Las URLs son compartibles, indexables y adecuadas para códigos QR en material turístico.
- La misma base de código web admite la instalación como PWA y, si se justifica, su empaquetado con Capacitor.
- El equipo puede validar contenido, comercio y participación antes de asumir la gestión de lanzamientos nativos.

### Negativas

- La PWA no puede garantizar rastreo GPS en segundo plano. El navegador puede detener las actualizaciones de ubicación cuando la app no está activa.
- El navegador puede eliminar datos almacenados; por ello, el contenido offline no puede asumir permanencia.
- En iOS, la instalación usa **Add to Home Screen** y no ofrece el mismo aviso de instalación ni el mismo ciclo de vida disponible en otras plataformas.
- Las push notifications son más débiles y menos consistentes en iOS.
- El soporte del navegador para instalación, notificaciones y comportamiento en segundo plano varía.
- El funcionamiento offline debe diseñarse de forma conservadora; no equivale a las garantías de almacenamiento local de una app nativa.

## Alternativas consideradas

### Flutter/Android primero

**Rechazada para la primera etapa.** Agrega tarifas de tienda, burocracia de publicación y trabajo de lanzamientos antes de validar demanda, contenido y supuestos comerciales. Permanece como opción futura de empaquetado mediante Capacitor, no como una base de código de producto separada.

### React Native primero

**Rechazada.** Exigiría una compilación nativa y una ruta de distribución sin resolver el problema inmediato de validación. También dividiría el comportamiento del frontend entre un producto web y un cliente móvil antes de estabilizar interfaces y flujos.

### Capacitor desde el día 0

**Aplazada.** Empaquetar la aplicación web con Capacitor es técnicamente directo, pero crea trabajo de empaquetado, firma y lanzamientos antes de existir una necesidad probada de una capacidad exclusiva de una app nativa. Se reconsideraría únicamente ante una necesidad concreta de ubicación en segundo plano, almacenamiento local permanente u otra capacidad nativa que afecte la adopción o las operaciones.

## Seguimientos

1. Medir la tasa de instalación de la PWA mediante un aviso opt-in y desde “Add to Home Screen” en iOS.
2. Probar la instalabilidad y el comportamiento offline en dispositivos Android e iOS representativos.
3. Registrar si el rastreo de ubicación es una necesidad recurrente y si “last updated” resulta suficiente.
4. Reevaluar un envoltorio nativo solo si el rastreo en segundo plano o la permanencia offline se convierte en un requisito de negocio.
5. Mantener Capacitor fuera del camino crítico hasta que exista esa evidencia.
