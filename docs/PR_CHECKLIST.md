# PR Checklist (docs & code)

Before opening a PR, verify:

- [ ] Branch name descriptive (e.g., `feature/<short>` or `docs/<short>`).
- [ ] Run `npm run dev` and ensure no runtime errors for UI changes.
- [ ] Update `docs/` with any design/semantic rationale linked to the change.
- [ ] If touching `src/core` include examples or tests showing input/output.
- [ ] If the change affects the semantics or responsibilities of `System`, `Spine`, `Alux`, `Engine` or `ContextRoom`, open an issue and obtain approval before implementing.
- [ ] Include migration notes if behavior changes, and update `docs/TECHNICAL_SUMMARY.md`.
- [ ] Keep commits small and focused; one feature/fix per PR.
- [ ] Add reviewers and a clear PR description summarizing impact and testing steps.

Recommended PR body template:

Summary:
- Short explanation (1–2 lines).

Files changed:
- List of notable files.

Why:
- Rationale and links to `docs/*`.

Testing steps:
- How to reproduce locally.

Approval required:
- List maintainers and note if semantic approval is required.
