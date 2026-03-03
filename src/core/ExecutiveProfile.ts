export const executiveRoles = [
  "Founder-Architect",
  "Framework Guardian",
  "Ecosystem CEO",
  "Project Lead"
] as const

export type ExecutiveRole = typeof executiveRoles[number]
type RoleInProject =
  | "founder"
  | "framework_guardian"
  | "project_lead"
  | "advisor"
  | "collaborator"
  | "observer"

interface ProjectMeta {
  projectId: string
  role: RoleInProject
}
interface ProjectContext {
  projectId: string
  role: RoleInProject
}
interface ExecutiveMetric {
  id: string
  description: string
  category: "decision" | "exposure" | "delegation" | "closure" | "coherence"
  weight: number
}
interface ExecutiveProfile {
  currentRole: string
  targetRole: string
  metrics: ExecutiveMetric[]
}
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