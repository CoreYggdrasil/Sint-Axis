## Purpose
Short guidance for AI coding agents working in this repository: how the system is organized, where domain logic lives, key developer workflows, and code patterns to follow.

## Quick Start (exact commands)
- Install: `npm install`
- Dev server: `npm run dev` (vite)
- Build: `npm run build` (`tsc -b && vite build`)
- Preview build: `npm run preview`
- Lint: `npm run lint`

## Big-picture architecture
- Entry for the domain simulation: [src/app/Sint-Axis.ts](src/app/Sint-Axis.ts#L1-L40) — constructs an `Engine` and runs simulations.
- Orchestration/core services: [src/core/Engine.ts](src/core/Engine.ts#L1-L300) — owns `System`, `Spine`, `Alux`, and `ContextRoom`; sequence: evaluate dynamic state -> system alignment -> spine interpretation -> alux presence.
- System analysis: [src/core/System.ts](src/core/System.ts#L1-L300) — produces `SystemReport` and syncs signals with the `CoherenceRegistry`.
- Narrative/interpretation: [src/core/Spine.ts](src/core/Spine.ts#L1-L200) — converts `SystemReport` into human-facing messages (or null for silence).
- Domain modules: `src/modules/*` (e.g., `Project.ts`, `DynamicState.ts`, `VitalState.ts`) contain the business model and getters/setters used by `Engine` and `System`.

## Key data flows & invariants
- `Engine.run(projects: Project[])` -> returns `{ systemReport, spineMessage, aluxMessage, projects }` (see [src/core/Engine.ts](src/core/Engine.ts#L1-L350)). Use these keys when wiring UI or tests.
- `CoherenceRegistry` is the canonical signal store: register/resolve signals and derive trends (refer to usages in [src/core/System.ts](src/core/System.ts#L1-L300)).
- `ContextRoom` is used for lightweight messages/responses; `Engine` and `System` will add responses and then `processContextRoom()` is invoked to derive more responses.

## Project-specific conventions
- Domain-first organization: core orchestration (in `src/core`) is separate from domain primitives in `src/modules` and UI in `src/UI`.
- Methods return and mutate `Project` objects (mutating domain model is expected). When changing a `Project` API, update callers in `Engine` and `System`.
- Simple text/UX strings are sometimes Spanish/English mixed and may include emojis in comments — preserve message intent when editing.
- Signal IDs are strings built as `category:key` (see `buildSignalId` in `src/core/System.ts`). Use that pattern when adding new signal types.

## Patterns & examples agents should follow
- When adding a new system signal, call `coherenceRegistry.register({ id, description, category, timestamp, resolved: false })` and use `resolve(id)` to clear it. See [src/core/System.ts](src/core/System.ts#L1-L300).
- When adding interpretation rules, put them in `Spine.interpret(report)` and return `string | null` (see [src/core/Spine.ts](src/core/Spine.ts#L1-L200)).
- Keep orchestration in `Engine` minimal: evaluate dynamic state, call `system.evaluateAlignment`, `spine.interpret`, and `alux.maybeAppear()` in that order (see [src/core/Engine.ts](src/core/Engine.ts#L1-L350)).

## Tests & debugging hints
- No test harness in repo; use `npm run dev` and exercise `SintAxis.runSimulation()` from the browser console or add a temporary route/component that calls it (the `SintAxis` constructor calls `Engine.init()` internally).
- `Engine.init()` will `console.log("Spine Engine: Initializing...")` and `Engine.run()` throws if not initialized — call `init()` in setup code or tests.

## Where to update documentation & examples
- Update this file when adding new core services (`src/core/*`), major `Project` API changes (`src/modules/Project.ts`), or new signal categories (`src/core/types.ts`).

## If something is unclear
- Ask the repo owner to point to the authoritative design doc or add inline TODO comments near the new change. When in doubt, preserve existing `Engine` orchestration order and the `SystemReport` shape.

---
Please review these notes and tell me which areas need more examples or deeper extraction (e.g., `CoherenceRegistry` internals or UI wiring). 

## Project documentation (imported)
The repository now includes a `docs/` folder with institutional and design artifacts provided by the project owner. Key files:

- [docs/00_INSTITUCIONAL.md](docs/00_INSTITUCIONAL.md)
- [docs/01_KOINO_ETHOS.md](docs/01_KOINO_ETHOS.md)
- [docs/02_OPERATIVA.md](docs/02_OPERATIVA.md)
- [docs/03_CONTEXT_ROOM.md](docs/03_CONTEXT_ROOM.md)
- [docs/04_ENTIDADES_Y_MAPA.md](docs/04_ENTIDADES_Y_MAPA.md)
- [docs/05_FOUNDATIONAL.md](docs/05_FOUNDATIONAL.md)
 - [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)
 - `docs/templates/` — fillable templates for `objetivos`, `flujo-uso`, `modelo-dominio`, `signals`, `ejemplos`

When modifying core behavior, consult these docs for governance, domain model, and ContextRoom rules. Prefer preserving the separation: Koino Ethos (institutional) vs Sint-Axis (technical instrument).

Quick links for contributors:
- Contribution guidelines: [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)
- Templates folder: [docs/templates](docs/templates)
