# 0001. Mantener React y separar El Coplero por capas

Fecha: 2026-12-13  
Estado: Aceptado

## Contexto

Ruta Shilica ya usa React 19, Vite y módulos por funcionalidad. La referencia
`tourapp-frontend` separa páginas, modelos, servicios y componentes compartidos;
`liquid-hero` aporta una portada inmersiva con una alternativa estática. La nueva
sección comunitaria necesita validación, persistencia anónima y moderación.

## Decisión

Mantener React y organizar El Coplero en `domain`, `application`,
`infrastructure`, `presentation` y `composition`. La UI depende del servicio de
aplicación; el adaptador Supabase implementa el contrato del dominio. La
portada conserva fotografía local licenciada y suma búsqueda directa, sin
copiar el motor WebGL ni incorporar una dependencia nueva.

```mermaid
flowchart LR
  visitor[Visitante sin cuenta] --> page[Presentación: El Coplero]
  page --> service[Aplicación: CoplaService]
  service --> repository[Dominio: CoplaRepository]
  repository --> adapter[Infraestructura: SupabaseCoplaRepository]
  adapter --> edge[Edge Function: envío anónimo]
  edge --> database[(Coplas pendientes)]
  editor[Equipo editorial] --> queue[Cola de moderación]
  queue --> database
```

## Alternativas consideradas

| Alternativa | Coste | Riesgo | Ajuste |
|---|---:|---:|---|
| Mantener React y aplicar capas al módulo nuevo | Bajo | Bajo | Alto: evita una migración sin necesidad técnica |
| Migrar toda la aplicación a Angular | Alto | Alto | Bajo: duplica trabajo y mantiene dos stacks durante la transición |
| Dejar el módulo acoplado a componentes y Supabase | Bajo al inicio | Medio | Bajo: mezcla reglas, presentación y persistencia |

## Consecuencias

- Los envíos no requieren cuenta y quedan pendientes hasta revisión editorial.
- RLS permite leer solo coplas aprobadas; las decisiones editoriales requieren rol.
- El límite temporal anti-spam guarda un hash salado de la IP, no la IP original.
- En modo demo, el envío se guarda únicamente en el navegador y se informa así.
- No se refactorizan otras páginas a estas capas en esta entrega.
- No se decide una migración global a Angular ni se copia el efecto WebGL de la referencia.
