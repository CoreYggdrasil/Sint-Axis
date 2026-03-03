## Technical Summary — Immediate actions & priorities

Purpose: condensed technical next-steps derived from the institutional and operational docs. These are pragmatic, small, testable tasks to increase system robustness without changing high-level semantics.

1) ContextRoom: formalize thresholds and lifecycle (high priority)
- Add a configurable `thresholdCount` (default 3) and expose it in `ContextRoom` constructor or config.
- Define explicit cycle closure policy (quarter change → new cycle; awaitingClosure flag behavior).
- Add unit tests for `addEntry`, `getUnprocessedEntries`, `markProcessed`, and detection heuristics.

2) CoherenceRegistry: add API documentation (high priority)
- Document methods: `register(signal)`, `resolve(id)`, `existsActive(id)`, `getActiveSignals()`, `getTrend(category)` and types for `Signal` and `Trend`.
- Add small examples in `docs/` showing `buildSignalId('risk', 'structural-instability')` usage.

3) Non-semantic code hygiene (medium priority)
- Extract pure helper functions from `evaluateAlignment` where helpful (no behavioral change).
- Ensure signal IDs always use `buildSignalId(category, key)`.

4) UI integration tasks (medium priority)
- Add a `Transitar` action in the UI: event name `ui:transitar` and a small component `UI/components/TransitButton.tsx` that emits the event and shows confirmation.
- Wire `Transitar` to UI mode settings (Directive/Depth) stored in session or `SessionContext`.

5) Tests & CI (low priority for now)
- Add placeholder tests for `ContextRoom` and `CoherenceRegistry` in a `tests/` folder.
- Add a `npm run test` script later when tests are added.

Notes on approvals
- Any semantic change to `System`, `Spine`, `Alux`, `Engine` or `ContextRoom` requires prior consultation (see `docs/CONTRIBUTING.md`).

Suggested owner-approved tasks (what I can implement with your OK)
- Implement `ContextRoom.thresholdCount` and corresponding unit tests.
- Create `docs/CoherenceRegistry.md` documenting the API and examples.
- Create `UI/components/TransitButton.tsx` skeleton and example wiring (no behavior change to core).

If you approve, I will implement the first two items as small PRs for your review.
