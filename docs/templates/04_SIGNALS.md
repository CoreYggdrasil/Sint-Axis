# Signals / Signal System

Describe signal categories, ids, and rules for registering/resolving.

- Category list (e.g., `risk`, `tension`, `opportunity`, `blockage`):
- Signal ID pattern: `category:key` (example: `risk:structural-instability`).
- When to register (conditions):
- When to resolve (conditions):
- Severity / trend semantics:
- Examples (input -> registered signal):

Notes:
- Prefer `buildSignalId(category, key)` helper where available.
- Keep IDs consistent and avoid ad-hoc hardcoded strings across files.
