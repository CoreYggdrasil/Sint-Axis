Summary:
Importa los documentos institucionales y de diseño proporcionados por el autor; añade `CONTRIBUTING.md`, plantillas en `docs/templates/`, UI spec y un resumen técnico con acciones inmediatas.

Files added / updated:
- Added: `docs/00_INSTITUCIONAL.md`, `docs/01_KOINO_ETHOS.md`, `docs/02_OPERATIVA.md`, `docs/03_CONTEXT_ROOM.md`, `docs/04_ENTIDADES_Y_MAPA.md`, `docs/05_FOUNDATIONAL.md`
- Added: `docs/CONTRIBUTING.md`, `docs/UI.md`, `docs/TECHNICAL_SUMMARY.md`, `docs/PR_CHECKLIST.md`
- Added templates: `docs/templates/01_OBJETIVOS.md`, `docs/templates/02_FLUJO_USO.md`, `docs/templates/03_MODELO_DOMINIO.md`, `docs/templates/04_SIGNALS.md`, `docs/templates/05_EJEMPLOS.md`
- Updated: `.github/copilot-instructions.md` (now references `docs/`)

Key notes:
- Mantener separación: Koino Ethos (institucional) vs Sint-Axis (técnico).
- Añadida cláusula en `docs/CONTRIBUTING.md`: cualquier cambio que afecte la semántica o responsabilidades de `System`, `Spine`, `Alux`, `Engine` o `ContextRoom` requiere consulta previa y aprobación.
- Documentos principales están en español (contenido institucional); nombres técnicos y código deben permanecer en inglés.

Testing / review steps:
1. Revisar `docs/*` para precisión y añadir comentarios en líneas específicas si hay ajustes de redacción.
2. Para cambios en código, ejecutar:
```bash
npm install
npm run dev
```
3. Verificar que la UI/UX spec en `docs/UI.md` refleja la intención visual y la ubicación del botón `Transitar`.
4. Confirmar que las plantillas en `docs/templates/` cubren los formatos que quieres usar.

Approval / reviewers:
- Requested reviewers: `CoreYggdrasil` (repo owner) and core maintainers.
- Nota: los cambios semánticos a las entidades core requieren autorización explícita antes de merge.

Next steps suggested:
- Merge after review and address any editorial tweaks.
- Optionally create follow-up PRs to implement the technical summary tasks (ContextRoom threshold, CoherenceRegistry docs, TransitButton skeleton).
