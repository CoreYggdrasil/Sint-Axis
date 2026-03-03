# Contributing

Breve guía para colaborar en la documentación y en el código del repositorio.

Principios:
- Los documentos institucionales (`docs/`) son canónicos; respetar la separación Koino Ethos (institucional) vs Sint-Axis (técnico).
- Documentos en español están bien; nombres técnicos, señales y código deben permanecer en inglés.

Flujo mínimo para cambios:
1. Crea una rama descriptiva: `git checkout -b docs/<short-description>`.
2. Haz cambios pequeños y atómicos (un tema por PR).
3. Ejecuta `npm install` si haces cambios en el código y prueba localmente:
```bash
npm install
npm run dev
```
4. Añade tests si cambias lógica crítica (opcional; no hay test harness ahora).
5. Commit con mensajes claros: `docs: add <short>` o `fix(core): <short>`.
6. Abre PR con descripción, referencias a `docs/*` relevantes y notas de compatibilidad.

Guías de documentación:
- Use las plantillas en `docs/templates/` para nuevos contenidos.
- Mantén tono institucional en Koino Ethos y tono técnico en `src/`/API docs.
- Evita incluir datos sensibles.

Cuando tocar `src/core` o `Project` API:
- Actualiza callers (`Engine`, `System`) en la misma PR.
- Añade un breve ejemplo de uso (input/output) en `docs/` si aplicable.

Importante — Cambios semánticos en entidades core:
- Cualquier cambio que afecte la semántica, comportamiento o responsabilidad de las entidades `System`, `Spine`, `Alux`, `Engine` o `ContextRoom` requiere consulta previa con el mantenedor del repositorio, aunque no cambie la firma pública/API.
- Para estos cambios, abrir una issue describiendo la modificación propuesta, el impacto esperado y un plan de migración; no proceder hasta obtener aprobación explícita.

Contacto:
- Para decisiones arquitectónicas que afecten a la separación institucional vs técnica, abrir una issue y etiquetar `architecture`.
