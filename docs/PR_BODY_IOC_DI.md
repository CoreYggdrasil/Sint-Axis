This PR introduces a small IoC/DI refactor and the minimal UI wiring to surface `Engine` state.

Summary of changes:
- Add service interfaces for core subsystems (`src/core/interfaces/Services.ts`).
- Make `Engine` accept injected dependencies (backwards-compatible defaults) (`src/core/Engine.ts`).
- Add a lightweight DI factory and helper (`src/core/di.ts`).
- Update `System` to accept the registry interface for DI compatibility (`src/core/System.ts`).
- Make `Alux` implement the `IAlux` interface (`src/core/Alux.ts`).
- Wire `Sint-Axis` and the app UI to use the DI factory and display `SystemReport`, `ContextRoom` responses and active signals (`src/app/Sint-Axis.ts`, `src/App.tsx`).

Notes:
- No behavioral changes intended; defaults preserve current runtime behavior.
- Build verified locally: `npm run build` completes successfully.

Next steps (suggested): add unit tests for `ContextRoom` and `CoherenceRegistry`, and add a CI workflow to run `build` and tests on PRs.

Reviewer: @CoreYggdrasil
