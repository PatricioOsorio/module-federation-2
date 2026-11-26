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
- **Última Actualización**: 2026-11-26

### Registro de Progreso

Solo fechas y aprendizajes por tema. El estado (`⏳` / `🔄` / `✅`) vive únicamente en [ROADMAP.md](./ROADMAP.md).

| Fase  | Tema (ID) | Fecha de Inicio | Fecha de Cierre | Notas / Aprendizajes Clave                                                                       |
| :---- | :-------: | :-------------: | :-------------: | :----------------------------------------------------------------------------------------------- |
| **0** |    0.1    |   2026-11-26    |   2026-11-26    | Monorepo Bun (`apps/*`), `tsconfig.base.json` + `noEmit`, `strictPort: true`, `dev` vs `preview` |
| **0** |    0.2    |   2026-11-26    |        —        | —                                                                                                |
| **0** |    0.3    |        —        |        —        | —                                                                                                |
| **1** |    1.1    |        —        |        —        | —                                                                                                |
| **1** |    1.2    |        —        |        —        | —                                                                                                |
| **2** |    2.1    |        —        |        —        | —                                                                                                |
| **3** |    3.1    |        —        |        —        | —                                                                                                |
| **3** |    3.2    |        —        |        —        | —                                                                                                |
| **4** |    4.1    |        —        |        —        | —                                                                                                |
| **4** |    4.2    |        —        |        —        | —                                                                                                |
| **5** |    5.1    |        —        |        —        | —                                                                                                |
| **6** |    6.1    |        —        |        —        | —                                                                                                |

---

## 📝 Diario de Decisiones Técnicas & Aprendizajes

### 0.1 — Workspace Multi-App & Tooling Base (2026-11-26)

- **Separación de tooling**: `esbuild` en `vite dev` solo transpila para HMR rápido; `tsc --noEmit` es obligatorio como carril separado, y `"noEmit": true` por app evita emitir `.js` al heredar `tsconfig.base.json`.
- **Determinismo de puertos y paridad**: `strictPort: true` evita saltos silenciosos de puerto que romperían las URLs de `remotes`; `vite preview` valida el bundle real de Rollup (`dist/`, chunks, `base`, CORS) que `dev` oculta.
- **Higiene de Bun workspaces**: `typescript` y el `bun.lock` único viven en la raíz; nunca dejar `package.json`, `bun.lock` ni `node_modules` sueltos dentro de `apps/` porque contaminan el glob `apps/*`.
