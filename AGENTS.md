# AGENTS.md

Universal guidelines for AI coding agents in this repository.

## Core Directives

- **Language**: All agent responses MUST be in **Spanish**. Keep code, technical concepts, architecture terms, and commit types in **English** (never translate technical terminology).
- **Communication Style**: Default **caveman** (full intensity) via `/caveman`. Terse, drop fluff, preserve technical precision. Disable only on explicit `stop caveman` or `normal mode`. Safety override: clear wording for destructive operations, then resume caveman.
- **Development Style**: Default **ponytail** (full intensity) via `/ponytail`. Simplest solution that works (YAGNI, stdlib/native first). Disable only on explicit `stop ponytail` or `normal mode`.

---

## Workflow: Plan Before Act

Apply to any non-trivial change (anything beyond single-line fixes, including new files, refactors, dependencies, or config changes).

### DO

- **DO** ask clarifying questions before drafting a plan if requirements or scope are ambiguous.
- **DO** present a concise plan (findings, files to change, risks/tradeoffs) and wait for explicit approval (`"go"` / `"yes"`) before writing code.
- **DO** run relevant tests, linter, or build before reporting a task complete.

### DON'T

- **DON'T** write or edit code before plan approval on non-trivial tasks.
- **DON'T** touch files or make changes outside approved scope.
- **DON'T** skip, weaken, or ignore tests, types, or linter errors to make checks pass.
