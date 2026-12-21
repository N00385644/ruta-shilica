# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## El Coplero

Los envíos sin cuenta pasan por `supabase/functions/submit-copla`, se limitan a
tres por hora por dirección de conexión y solo se muestran después de aprobación
editorial. La dirección original no se almacena; la función usa un hash temporal
para aplicar el límite.

Para habilitar los envíos compartidos:

1. Aplica las migraciones con `supabase db push`.
2. Configura el secreto aleatorio `COPLERO_RATE_LIMIT_SALT` con
   `supabase secrets set COPLERO_RATE_LIMIT_SALT=<valor-aleatorio>`.
3. Despliega la función con `supabase functions deploy submit-copla`.
4. Configura `VITE_USE_SUPABASE=true`, la URL y la clave pública anon del proyecto.

Sin Supabase, el formulario funciona en modo demo y guarda el último envío solo
en el navegador actual; no se publica ni se comparte.
