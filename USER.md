# USER.md — Perfil del Desarrollador & Bitácora de Aprendizaje

Este archivo centraliza el perfil del desarrollador, sus objetivos y el progreso del laboratorio para mantener contexto completo entre sesiones.

---

## 👤 Perfil del Desarrollador

- **Experiencia Frontend**: React 18/19 + TypeScript estricto, arquitectura limpia, inyección de dependencias y patrones de diseño.
- **Experiencia previa en Microfrontends**: `originjs/vite-plugin-federation` `1.3.5` (sin actualizar por cambios de comportamiento en compartición de estilos entre MFEs).
- **Experiencia Backend / Tooling**: NestJS, TypeScript estricto, configuración modular y pipelines de calidad.
- **Dominio del Lab (`Catalog Shell`)**:
  - `apps/host-shell`: Chrome, Auth/Sesión mock, contador de carrito en header y Home (`/`).
  - `apps/remote-catalog`: `./FeaturedWidget` (embebido en Home) y `./CatalogApp` (`/catalog`, `/catalog/:id`, emite `add-to-cart`).
  - `packages/contracts`: SSOT de tipos de sesión, producto y eventos Host <-> Remote.
- **Objetivo principal en este repo**: Dominar **Module Federation 2.0** (`@module-federation/enhanced`, `@module-federation/runtime`, plugins de bundler, `DTS`, `Bridge`, observabilidad) y desarrollar **criterio arquitectónico propio** para decidir cómo y cuándo usar (o no usar) MFEs en producción.

---

## 🎯 Filosofía de Aprendizaje

1. **Práctica Deliberada & Problem-Based Learning**: Lean Notes concisas (`notes/`) + reto práctico inmediato + verificación real en browser/runtime.
2. **Copiloto Socrático**: El agente guía con pistas escalonadas (`L1 -> L2 -> L3`) y cuestiona decisiones arquitectónicas; el desarrollador escribe 100% del código.
3. **Criterio sobre Recetas**: Entender qué ocurre bajo el capó (chunks, `mf-manifest.json`, `shared scope`, `CSS` boundary, fallo de red) antes de adoptar abstracciones.

---

## 📊 Bitácora de Avance

### Estado Actual

- **Status por tema**: ver [ROADMAP.md](./ROADMAP.md) — fuente única de verdad del progreso.
- **Última Actualización**: 2026-11-27

### Registro de Progreso

Solo fechas y aprendizajes por tema. El estado (`⏳` / `🔄` / `✅`) vive únicamente en [ROADMAP.md](./ROADMAP.md).

| Fase  | Tema (ID) | Fecha de Inicio | Fecha de Cierre | Notas / Aprendizajes Clave                                                                                 |
| :---- | :-------: | :-------------: | :-------------: | :--------------------------------------------------------------------------------------------------------- |
| **0** |    0.1    |   2026-11-26    |   2026-11-26    | Monorepo Bun (`apps/*`), `tsconfig.base.json` + `noEmit`, `strictPort: true`, `dev` vs `preview`           |
| **0** |    0.2    |   2026-11-26    |   2026-11-27    | Flat config raíz, `projectService: true`, `eslint-config-prettier` al final, Husky + `commitlint`          |
| **0** |    0.3    |   2026-11-27    |   2026-11-27    | `async boundary` (`main.tsx` -> `bootstrap.tsx`), split Rollup, `mf-manifest.json` vs `remoteEntry.js`     |
| **1** |    1.1    |   2026-11-27    |   2026-11-27    | `createModuleFederationConfig`, `snake_case`, `mf-manifest.json`, `window.__FEDERATION__`, ambient `.d.ts` |
| **1** |    1.2    |   2026-11-27    |        —        | —                                                                                                          |
| **2** |    2.1    |        —        |        —        | —                                                                                                          |
| **3** |    3.1    |        —        |        —        | —                                                                                                          |
| **3** |    3.2    |        —        |        —        | —                                                                                                          |
| **4** |    4.1    |        —        |        —        | —                                                                                                          |
| **4** |    4.2    |        —        |        —        | —                                                                                                          |
| **5** |    5.1    |        —        |        —        | —                                                                                                          |
| **6** |    6.1    |        —        |        —        | —                                                                                                          |

---

## 📝 Diario de Decisiones Técnicas & Aprendizajes

### 0.1 — Workspace Multi-App & Tooling Base (2026-11-26)

- **Separación de tooling**: `esbuild` en `vite dev` solo transpila para HMR rápido; `tsc --noEmit` es obligatorio como carril separado, y `"noEmit": true` por app evita emitir `.js` al heredar `tsconfig.base.json`.
- **Determinismo de puertos y paridad**: `strictPort: true` evita saltos silenciosos de puerto que romperían las URLs de `remotes`; `vite preview` valida el bundle real de Rollup (`dist/`, chunks, `base`, CORS) que `dev` oculta.
- **Higiene de Bun workspaces**: `typescript` y el `bun.lock` único viven en la raíz; nunca dejar `package.json`, `bun.lock` ni `node_modules` sueltos dentro de `apps/` porque contaminan el glob `apps/*`.

### 0.2 — Code Quality Tooling: ESLint, Prettier, Husky & Commitlint (2026-11-27)

- **Descubrimiento automático de tipos (`projectService: true`)**: Compartir la config viene de tener un `eslint.config.mjs` único en raíz; `projectService: true` evita listar rutas manuales de `tsconfig.json` porque resuelve el `tsconfig` más cercano por cada archivo `.ts`/`.tsx` del monorepo.
- **Seguridad en asincronía (`no-floating-promises`)**: `tsc --noEmit` permite llamar una función `async` sin consumir su `Promise`; ESLint atrapa promesas sin `await`, `.catch` ni `void` que producirían _unhandled rejections_ silenciosos.
- **Precedencia en Flat Config (`eslint-config-prettier`)**: En Flat Config el último elemento gana; `eslint-config-prettier` solo desactiva reglas de formato, por eso va al final para que presets posteriores no las reactiven.
- **Hooks rápidos y deterministas**: `lint-staged` en `pre-commit` y `commitlint` en `commit-msg` frenan errores de formato, tipos y commits inválidos antes de llegar al historial.

### 0.3 — Mental Model: `originjs` 1.3.5 vs Module Federation 2.0 (2026-11-27)

- **Separación de artefactos en MF 2.0**: `mf-manifest.json` expone metadata declarativa (`publicPath`, `exposes`, `shared`, `@mf-types`); `remoteEntry.js` es el contenedor JS ejecutable (no contiene toda la app, sino el mapa y runtime de entrada hacia los chunks expuestos).
- **Por qué existe el `async boundary`**: Los `import` estáticos en ESM se evalúan antes de ejecutar el cuerpo del módulo; diferir `react` y `<App />` detrás de `import('./bootstrap')` permite negociar `shared` en runtime antes de evaluar dependencias.
- **Control de errores en frontera**: `import('./bootstrap')` devuelve una `Promise`; `tsc` y el browser permiten omitir `.catch`, pero `@typescript-eslint/no-floating-promises` lo bloquea en `eslint`.

### 1.1 — Exposes & Remotes con `mf-manifest.json` (2026-11-27)

- **Identificadores y contratos de `exposes`**: El `name` federado usa `snake_case` (`host_shell`, `remote_catalog`) porque `-` es operador inválido en identificadores JS/globales de runtime; las claves de `exposes` llevan `./` y `React.lazy()` requiere `default` export (o mapear el named export).
- **`mf-manifest.json` vs `remoteEntry.js`**: El manifiesto expone metadata JSON declarativa (`publicPath`, mapa de chunks de `exposes`, `shared`, `@mf-types`) antes de ejecutar JS remoto; `window.__FEDERATION__` refleja instancias y registro vivo en el browser.
- **Fronteras hasta fases siguientes**: `./FeaturedWidget` se mantiene stateless mientras `shared` no esté activo (`2.1`) para evitar doble instancia de React en hooks; `src/remotes.d.ts` tipa con `ComponentType` dentro de `declare module` (sin `import` raíz) hasta activar `dts: true` en `3.1`.
