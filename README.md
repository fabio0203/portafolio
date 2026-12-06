# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## Productos (SaaS) y cobro con TropiPay

- Cada producto tiene su landing en `public/<producto>/` con sección de precio y botón de compra (`public/tienda/comprar.js`, común a todas), y su página de después del pago en `public/<producto>/empezar/` (pasos para entrar, primeros pasos y descarga; estructura común en `public/tienda/empezar.css` y `empezar.js`).
- Recorrido: botón "Empezar ahora" → pedido (nube o instalado, nombre, correo, WhatsApp) → `/api/checkout` → TropiPay → `<producto>/empezar/?ref=…`, que pregunta a `/api/pedido` si el pago ya está confirmado. Si el cobro con tarjeta no está activo o falla, el pedido sigue por WhatsApp y queda en Web Leads.
- **Cobro en línea apagado (6-12-2026):** `PAGO_EN_LINEA = false` en `src/data/precios.ts`. Todo pedido se cierra por WhatsApp hasta que exista la cuenta de empresa de TropiPay; entonces se pone en `true`.
- **Agenda de videollamadas:** `public/agenda/agenda.js`, común a la web y a las landings. Cualquier elemento con `data-agendar="tema"` la abre. Pide las horas libres al Apps Script del panel (`GET ?accion=huecos`) y agenda con `web_cita`. Si la agenda no contesta, ofrece WhatsApp.
- Precios vigentes (5-12-2026): FitManager 20 USD/mes, AstroGestion 29 USD/mes. `GET /api/checkout` los publica para las landings.
- Textos: `src/data/productos.ts`. Precios (USD): `src/data/precios.ts` (`null` = "Precio a consultar", el botón abre WhatsApp).
- Cobro: funciones de Cloudflare Pages en `functions/api/` (`checkout` crea el enlace de pago, `tropipay` recibe la notificación y verifica la firma).
- Variables en Cloudflare Pages → Settings → Variables and Secrets (como **Secret**):
  - `TROPIPAY_CLIENT_ID`, `TROPIPAY_CLIENT_SECRET` (TropiPay → Aplicaciones y credenciales)
  - `TROPIPAY_ENTORNO` = `pruebas` para el sandbox; vacío o `produccion` para cobrar de verdad
  - `DESCARGA_FITMANAGER`, `DESCARGA_ASTROGESTION`: enlace del instalador de cada producto. Solo se entrega a pedidos pagados; no va en el repositorio porque es público.
  - `APPS_SCRIPT_URL` (la /exec del panel) y `APPS_SCRIPT_CLAVE` (la misma CLAVE del Apps Script) → las ventas llegan a "Web Ventas" y a Alfred.
