# ROADMAP: Module Federation 2.0 Mastery & Architectural Judgment

Este temario cubre lo **mínimo indispensable** de **Module Federation 2.0** (`@module-federation/vite`, `@module-federation/runtime`, `DTS`) para construir y decidir proyectos reales con React 19 + TypeScript estricto. Los temas avanzados o situacionales viven en la sección de **Opcionales bajo demanda**.

Cada tema abajo se procesa con el **Practice-First Cognitive Learning Cycle** de [AGENTS.md](./AGENTS.md) §2:

- **Under the Hood** -> insumo para el Step 2 (Lean Note en `notes/`).
- **Hands-on Challenge** -> base del Step 3 (reto práctico en `apps/` y `packages/`).
- **DoD** -> criterio de cierre usado en el Step 5 (Architectural Review + verificación en browser/runtime) antes de marcar el tema `✅ Completado`.

> **This file is the single source of truth for topic status.** [USER.md](./USER.md) only tracks dates and learnings, never status. Valid values for `**Estado**`: `⏳ Pendiente` · `🔄 En progreso` · `✅ Completado`. A phase checkbox in the "🗺️ Mapa de Fases" list above is marked `[x]` only once every topic inside it is `✅ Completado`.

---

## 🗺️ Mapa de Fases (Núcleo Indispensable)

- [x] **Fase 0: Setup del Workspace & Mental Model (MF 2.0 vs `originjs`)**
- [ ] **Fase 1: Federación Estática & Anatomía de Runtime**
- [ ] **Fase 2: Shared Dependencies & Ciclo de Vida React 19**
- [ ] **Fase 3: Contratos, Routing & Estado entre Equipos**
- [ ] **Fase 4: `Runtime SDK` & Resiliencia**
- [ ] **Fase 5: CSS Boundary & Design System**
- [ ] **Fase 6: Criterio de Producción**

---

## 📌 Fase 0: Setup del Workspace & Mental Model (MF 2.0 vs `originjs`)

### 0.1 Workspace Multi-App & Tooling Base (Vite + React 19 + TS Estricto)

- **Under the Hood**: Anatomía de un monorepo multi-app con Bun workspaces (`apps/host-shell`, `apps/remote-catalog`); herencia desde `tsconfig.base.json` y por qué tener scripts separados de `dev` y `build` + `preview` en puertos independientes (HMR oculta bugs de `base`/`publicPath`, chunks asíncronos y CORS).
- **Hands-on Challenge**: Crear `apps/host-shell` y `apps/remote-catalog` con Vite + React 19 + TypeScript estricto (`strict: true`), configurar puertos distintos y scripts raíz en `package.json` (`dev`, `build`, `preview`, `typecheck`) para levantar y previsualizar ambos builds.
- **DoD**: Ambas apps compilan sin errores (`bun run typecheck && bun run build`) y arrancan en puertos independientes tanto en `dev` como en `preview`.
- **Estado**: ✅ Completado

### 0.2 Code Quality Tooling: ESLint, Prettier, Husky & Commitlint

- **Under the Hood**: Prevención automática de code smells en monorepo: ESLint flat config con `typescript-eslint` (`strictTypeChecked` / zero `any`, promesas sin manejar, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`), Prettier determinista (`eslint-config-prettier`), Git Hooks con `husky` + `lint-staged` en `pre-commit` y `commitlint` para Conventional Commits en `commit-msg`.
- **Hands-on Challenge**: Configurar ESLint estricto en la raíz del workspace (cubriendo `apps/*` y `packages/*`), Prettier y hooks `pre-commit` + `commit-msg` con Husky para bloquear código sin formato, `any` implícitos/explícitos, hooks mal usados o mensajes fuera de Conventional Commits.
- **DoD**: `bun run lint` y `bun run format:check` pasan; intentar un commit con `any`, promesa flotante, formato roto o mensaje inválido es rechazado por Husky.
- **Estado**: ✅ Completado

### 0.3 Mental Model: `originjs` 1.3.5 vs Module Federation 2.0

- **Under the Hood**: Diferencia estructural entre `originjs/vite-plugin-federation` 1.3.5 (generación build-time acoplada a Rollup) y MF 2.0 (`@module-federation/vite` + `@module-federation/runtime`): qué contiene `mf-manifest.json` vs `remoteEntry.js`, y por qué existe el `async boundary` (`main.tsx` -> `import('./bootstrap')`) para negociación asíncrona de `shared`.
- **Hands-on Challenge**: Introducir el `async boundary` (`src/main.tsx` -> `src/bootstrap.tsx`) en `host-shell` y `remote-catalog`, inspeccionando el orden de ejecución antes y después de la negociación de runtime.
- **DoD**: Ambas apps montan vía `bootstrap.tsx` y se verifica en DevTools Sources/Network el orden de carga del entry respecto al chunk principal.
- **Estado**: ✅ Completado

---

## 📌 Fase 1: Federación Estática & Anatomía de Runtime

### 1.1 Exposes & Remotes con `mf-manifest.json`

- **Under the Hood**: Configuración oficial con `createModuleFederationConfig` (`name`, `filename`, `manifest: true`, `exposes`, `remotes`), estructura de `mf-manifest.json` (metadata de chunks, assets, remotes, shared), e inspección de `window.__FEDERATION__` en el browser.
- **Hands-on Challenge**: Exponer `./FeaturedWidget` desde `remote-catalog` con `manifest: true` y consumirlo de forma estática en el Home de `host-shell` apuntando al `mf-manifest.json`.
- **DoD**: `host-shell` renderiza el componente remoto; Network muestra la petición de `mf-manifest.json` + chunks remotos, y `window.__FEDERATION__` refleja el registro del remote.
- **Estado**: ✅ Completado

### 1.2 Dev vs Build/Preview Parity & CORS

- **Under the Hood**: Diferencias críticas entre `vite dev` (ESM transformado on-the-fly) y `vite build` + `vite preview` (bundles reales, `base` / `publicPath`, chunk splitting y headers CORS entre orígenes distintos).
- **Hands-on Challenge**: Servir `remote-catalog` desde build estático (`preview` en puerto dedicado) consumido por `host-shell`, diagnosticar y resolver problemas reales de `base` URL y CORS.
- **DoD**: El flujo completo funciona en modo `preview` (no solo en `dev`) sin errores 404 de assets ni bloqueos CORS en consola/Network.
- **Estado**: 🔄 En progreso

---

## 📌 Fase 2: Shared Dependencies & Ciclo de Vida React 19

### 2.1 `shared`: `singleton`, `requiredVersion`, `strictVersion` & `shareStrategy`

- **Under the Hood**: Cómo funciona el `shared scope` en runtime; qué ocurre internamente cuando `react`/`react-dom` no son `singleton: true` (dos instancias en memoria rompen hooks y `React Context`); papel de `requiredVersion` y `strictVersion` en negociación semver; y diferencia conceptual entre `shareStrategy: 'version-first'` y `'loaded-first'`.
- **Hands-on Challenge**: Configurar `react` y `react-dom` compartidos en ambas apps; provocar intencionalmente primero una doble instancia (sin `singleton`) y luego un fallo por `strictVersion` con versión incompatible para observar el comportamiento exacto en browser, y finalmente dejar la configuración sana.
- **DoD**: Verificado en browser: falla de hooks/doble instancia reproducida; error/warning de `strictVersion` observado; estado final sano con una única instancia de React cargada en Network/Runtime.
- **Estado**: ⏳ Pendiente

---

## 📌 Fase 3: Contratos, Routing & Estado entre Equipos

### 3.1 Tipos Federados con `dts: true` (`@mf-types`)

- **Under the Hood**: Flujo de generación de declaraciones `.d.ts` (`@mf-types.zip`) en el producer con `dts: true`, descarga automática en el consumer vía `mf-manifest.json`, resolución mediante `tsconfig.json` (`paths: { "*": ["./@mf-types/*"] }`) y diagnóstico de errores `TYPE-001`.
- **Hands-on Challenge**: Activar `dts: true` en `remote-catalog` y `host-shell`, consumir props tipadas estrictamente sin `any` ni `declare module` manuales, y verificar que cambiar una prop obligatoria en `remote-catalog` rompa el `tsc` del `host-shell`.
- **DoD**: `host-shell` resuelve tipos desde `@mf-types` con autocompletado y `tsc --noEmit` falla al introducir un breaking change en el contrato remoto.
- **Estado**: ⏳ Pendiente

### 3.2 Routing, Estado Compartido & `packages/contracts`

- **Under the Hood**: Quién es dueño de la URL (shell routing vs sub-rutas del remote), cómo pasar sesión/usuario/filtros desde `host-shell` a `remote-catalog` sin acoplar un store global mutable (`Redux`/`Zustand` acoplado), y cuándo extraer interfaces/eventos a un workspace package (`packages/contracts`) además de `DTS`.
- **Hands-on Challenge**: Configurar rutas compartidas (`host-shell` dueño del router principal montando rutas de `remote-catalog`), crear `packages/contracts` para el contexto de sesión y eventos de navegación tipados, y comunicar Host <-> Remote sin globals implícitos en `window`.
- **DoD**: Navegación profunda (`/catalog/:id`) y recarga directa funcionan, y Host <-> Remote intercambian datos y eventos con contratos estrictos en TS.
- **Estado**: ⏳ Pendiente

---

## 📌 Fase 4: `Runtime SDK` & Resiliencia

### 4.1 Carga Dinámica con Runtime API (`init`, `registerRemotes`, `loadRemote`)

- **Under the Hood**: Separación entre config estática de build y `@module-federation/runtime`; registro dinámico de URLs por ambiente, tenant o feature flag sin recompilar el `host`.
- **Hands-on Challenge**: Reemplazar la URL hardcodeada de `remote-catalog` por un registro dinámico en runtime (leyendo un `remotes.config.json` servido como asset/endpoint) usando `registerRemotes` y `loadRemote`.
- **DoD**: Cambiar la URL del remote en el JSON de runtime redirige al remote sin hacer `vite build` nuevo en `host-shell`.
- **Estado**: ⏳ Pendiente

### 4.2 Frontera de Fallo & Diagnóstico (`RUNTIME-001`..`RUNTIME-008`)

- **Under the Hood**: Tratar todo `Remote` como dependencia de red no confiable; `ErrorBoundary` + `Suspense` + fallback UI; y clasificación real de `RUNTIME-001` / `RUNTIME-008` (`ScriptNetworkError` vs `ScriptExecutionError`) usando consola, Network y `/mf`.
- **Hands-on Challenge**: Implementar un `RemoteBoundary` (`ErrorBoundary` + `Suspense` + retry manual/fallback UI) en `host-shell`; simular tanto `remote-catalog` apagado (red caída) como un error de ejecución en el bundle remoto.
- **DoD**: Con `remote-catalog` caído o lanzando error en init, `host-shell` no colapsa, muestra fallback controlado con opción de reintento y se identifica el código `RUNTIME-xxx` exacto.
- **Estado**: ⏳ Pendiente

---

## 📌 Fase 5: CSS Boundary & Design System

### 5.1 Estrategia de CSS & Design System (Caso `originjs` 1.3.5)

- **Under the Hood**: Por qué compartir CSS global implícito entre MFEs genera colisiones silenciosas; qué cambia en la inyección de CSS de Vite/`@module-federation/vite` frente a `originjs` 1.3.5; comparación práctica entre `CSS Modules`, `@layer` / Tailwind prefix y Design System explícito (`packages/ui` o tokens CSS).
- **Hands-on Challenge**: Reproducir una colisión real de estilos globales entre `host-shell` y `remote-catalog`, y resolverla aplicando una frontera explícita (`CSS Modules` + tokens compartidos) garantizando cero fuga de estilos en ambos sentidos.
- **DoD**: Modificar estilos en `remote-catalog` no altera componentes de `host-shell` (y viceversa) tanto en `dev` como en `preview`.
- **Estado**: ⏳ Pendiente

---

## 📌 Fase 6: Criterio de Producción

### 6.1 Decisión Arquitectónica: Cuándo NO Usar MF 2.0

- **Under the Hood**: Costo operativo real de MF 2.0 (cache busting de `mf-manifest.json`, CORS, versionado de contratos, debugging distribuido, waterfall de red) frente a workspace packages, monolito modular o iframes.
- **Hands-on Challenge**: Elaborar un ADR (`notes/6-production-judgment/6.1-adr-cuando-no-usar-mf2.md`) evaluando el propio lab (`host-shell`, `remote-catalog`, `packages/contracts`): qué partes justifican MF 2.0 en producción y cuáles deberían ser un package estándar.
- **DoD**: ADR revisado con criterios medibles (independencia de deploy, ownership de equipos, costo de latencia y versionado).
- **Estado**: ⏳ Pendiente

---

## 🧩 Opcionales Bajo Demanda (Solo si surge necesidad real)

### O.1 App-Level Federation & Multi-Versión con `@module-federation/bridge-react`

- **Cuándo hacerlo**: Si necesitas convivir React 18 y React 19 en la misma página, integrar otro framework (Vue/Svelte), o aislar sub-apps completas con routers independientes (`createBridgeComponent` + `createRemoteAppComponent`).
- **Estado**: ⏳ Pendiente

### O.2 Observabilidad (`@module-federation/observability-plugin`) & `preloadRemote`

- **Cuándo hacerlo**: Si necesitas telemetría estructurada de carga en producción (`traceId`, `summary.phases`, `ownerHint`) o optimizar LCP con preloading estratégico.
- **Estado**: ⏳ Pendiente
