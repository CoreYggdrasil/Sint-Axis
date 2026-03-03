# Ejemplos / Input-Output

Incluye ejemplos concretos que faciliten pruebas y validación.

- Example name:
- Input `projects` (JSON-like):
```
[
  {
    "name": "Prototype",
    "vitalState": "ActiveDevelopment",
    "energyLevel": "High",
    "riskLevel": 20,
    "constancy": 60
  }
]
```
- Expected `Engine.run()` output (summary):
```
{
  systemReport: { /* keys */ },
  spineMessage: null | "...",
  aluxMessage: null | "...",
  projects: [ /* possibly mutated projects */ ]
}
```
- Notas sobre interpretación de resultados:
