# Modelo de Dominio

Documenta las entidades principales, atributos y responsabilidades.

- Entidad (nombre):
  - Descripción:
  - Campos principales (nombre: tipo — breve):
  - Métodos públicos importantes:
  - Efectos secundarios / mutaciones esperadas:

Ejemplo: `Project`
- Descripción: Representa un proyecto con ritmo y estado vital.
- Campos: `name: string`, `vitalState: VitalState`, `energyLevel: EnergyLevel`, `growth: number`.
- Métodos: `getVitalState()`, `setDynamicState()`, `isBlocked()`.
