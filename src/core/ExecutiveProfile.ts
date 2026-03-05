export const executiveRoles = [
  "Founder-Architect",
  "Framework Guardian",
  "Ecosystem CEO",
  "Project Lead"
] as const

export type ExecutiveRole = typeof executiveRoles[number]
// Project meta/context types are intentionally omitted until required.
export type ExecutiveDimension =
  | "framework_guardianship"
  | "rhythm_protection"
  | "resource_integrity"
  | "non_intervention_capacity"

export interface ExecutiveMetric {
  id: string
  dimension: ExecutiveDimension
  description: string
  weight: number
}

export interface ExecutiveProfile {
  currentRole: string
  targetRole: string
  charterReference: string
  metrics: ExecutiveMetric[]
}