import { Project } from "../modules/Project"
import { VitalState } from "../modules/VitalState"
import { DynamicState } from "../modules/DynamicState"
import type { ICoherenceRegistry } from "./interfaces/Services"
import { signalCategories } from "./types"
import type { SignalCategory, Trend } from "./types"
import type { ContextEntry, ContextRoom } from "../modules/ContextRoom"


export interface SystemReport {
  projectSyntheses: ProjectSynthesis[]
  structuralTension: number
  criticalFlags: string[]
  structuralSuggestions: StructuralSuggestion[]
  architecturalObservations: string[]
  latentOpportunity?: string
  coherenceTrend?: Partial<Record<SignalCategory, Trend>>
}

export interface StructuralSuggestion {
  id: string
  message: string
  severity: "low" | "moderate" | "high"
}
export type ProjectSynthesis = {
  name: string
  structuralState: "Stable" | "StrategicPause" | "Blocked" | "Critical" | "Aligned"
  isStrategicPause: boolean
  isBlocked: boolean
  isCritical: boolean
}

export class System {
  private coherenceRegistry: ICoherenceRegistry
  constructor(coherenceRegistry: ICoherenceRegistry) {
    this.coherenceRegistry = coherenceRegistry

  }
  private buildSignalId(
    category: SignalCategory,
    key: string
  ): string {
    return `${category}:${key}`
  }
  private synthesizeProject(project: Project): ProjectSynthesis {
    const vital = project.getVitalState()
    const dynamic = project.getDynamicState()

    const isStrategicPause =
      vital === VitalState.Frenado &&
      project.hasIntendedNextState() &&
      project.getRiskLevel() < 70 &&
      dynamic !== DynamicState.Critical

    const isBlocked = project.isBlocked()
    const isCritical = dynamic === DynamicState.Critical

    let structuralState: ProjectSynthesis["structuralState"] = "Stable"

    if (isStrategicPause) structuralState = "StrategicPause"
    else if (isBlocked) structuralState = "Blocked"
    else if (isCritical) structuralState = "Critical"
    else if (dynamic === DynamicState.Aligned) structuralState = "Aligned"

    return {
      name: project.name,
      structuralState,
      isStrategicPause,
      isBlocked,
      isCritical
    }
  }


  private syncSignal(
    id: string,
    category: SignalCategory,
    description: string,
    shouldBeActive: boolean
  ): void {
    const exists = this.coherenceRegistry.existsActive(id)

    if (shouldBeActive && !exists) {
      this.coherenceRegistry.register({
        id,
        description,
        category,
        timestamp: Date.now(),
        resolved: false
      })
    }

    if (!shouldBeActive && exists) {
      this.coherenceRegistry.resolve(id)
    }
  }
  public processContext(entries: ContextEntry[], contextRoom: ContextRoom): void {
    if (entries.length > 3) {
      contextRoom.addResponse({
        id: crypto.randomUUID(),
        source: "system",
        content: "Pattern density increasing.",
        relatedEntryIds: entries.map(e => e.id),
        timestamp: Date.now()
      })
    }
  }
  public evaluateAlignment(projects: Project[]): SystemReport {
    // 🔗 Dependencias bloqueadas
    const report: SystemReport = {
      projectSyntheses: [],
      structuralTension: 0,
      criticalFlags: [],
      structuralSuggestions: [],
      architecturalObservations: []
    }
    const tensionSignalId = "tension-high"


    this.syncSignal(
      tensionSignalId,
      "tension",
      "Structural tension exceeding safe threshold.",
      report.structuralTension > 0.4
    )
    report.projectSyntheses =
      projects.map(p =>
        this.synthesizeProject(p)
      )
    const unstable = projects.filter(p => {
      const stage = p.getEcosystemStage()

      if (stage === "seed") return false

      return (
        p.getRiskLevel() > 70 ||
        p.getDynamicState() === DynamicState.Critical
      )
    })
    const signalId = this.buildSignalId("risk", "structural-instability")

    this.syncSignal(
      signalId,
      "risk",
      "Structural instability detected.",
      unstable.length > 0
    )

    const readySeeds = projects.filter(p =>
      p.getVitalState() === VitalState.Seed &&
      p.isReadyToExplore() &&
      !p.isBlocked()
    )
    const opportunitySignalId = "latent-opportunity"

    const opportunityExisting = this.coherenceRegistry.existsActive(opportunitySignalId)

    if (readySeeds.length > 0 && !opportunityExisting) {
      this.coherenceRegistry.register({
        id: opportunitySignalId,
        description: "Latent growth opportunity detected.",
        category: "opportunity",
        timestamp: Date.now(),
        resolved: false
      })
    }

    if (readySeeds.length === 0 && opportunityExisting) {
      this.coherenceRegistry.resolve(opportunitySignalId)
    }

    if (readySeeds.length > 0) {
      report.latentOpportunity =
        "Growth pressure detected beyond containment."
    }

    // 3️ Dependencias bloqueando evolución
    const blockedSeeds = projects.filter(p =>
      p.getVitalState() === VitalState.Seed &&
      p.isReadyToExplore() &&
      p.isBlocked()
    )

    const dependencyBlocked = projects.filter(p => {
      const blockageSignalId = "dependency-blockage"

      const blockageExisting = this.coherenceRegistry
        .getActiveSignals()
        .find(s => s.id === blockageSignalId)

      if (dependencyBlocked.length > 0 && !blockageExisting) {
        this.coherenceRegistry.register({
          id: blockageSignalId,
          description: "Sequential dependency blocking evolution.",
          category: "blockage",
          timestamp: Date.now(),
          resolved: false
        })
      }

      if (dependencyBlocked.length === 0 && blockageExisting) {
        this.coherenceRegistry.resolve(blockageSignalId)
      }
      const deps = p.getDependencies()
      if (deps.length === 0) return false

      return deps.some(depName => {
        const dependency = projects.find(pr => pr.name === depName)
        if (!dependency) return false

        return dependency.getVitalState() === VitalState.Seed

      })
    }
    )
    if (blockedSeeds.length > 0) {
      report.architecturalObservations.push(
        "Sequential dependency delaying structural expansion."
      )
    }
    if (dependencyBlocked.length > 0) {
      report.architecturalObservations.push(
        "Sequential dependency blocking evolutionary path."
      )
    }
    report.coherenceTrend = {}

    for (const category of signalCategories) {
      report.coherenceTrend[category] =
        this.coherenceRegistry.getTrend(category)
    }
    return report
  }
}