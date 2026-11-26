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

| Fase  | Tema (ID) | Fecha de Inicio | Fecha de Cierre | Notas / Aprendizajes Clave |
| :---- | :-------: | :-------------: | :-------------: | :------------------------- |
| **0** |    0.1    |        —        |        —        | —                          |
| **0** |    0.2    |        —        |        —        | —                          |
| **0** |    0.3    |        —        |        —        | —                          |
| **1** |    1.1    |        —        |        —        | —                          |
| **1** |    1.2    |        —        |        —        | —                          |
| **2** |    2.1    |        —        |        —        | —                          |
| **3** |    3.1    |        —        |        —        | —                          |
| **3** |    3.2    |        —        |        —        | —                          |
| **4** |    4.1    |        —        |        —        | —                          |
| **4** |    4.2    |        —        |        —        | —                          |
| **5** |    5.1    |        —        |        —        | —                          |
| **6** |    6.1    |        —        |        —        | —                          |

---

## 📝 Diario de Decisiones Técnicas & Aprendizajes

_(Se actualiza al cierre de cada tema tras el paso Feynman & Sync.)_
