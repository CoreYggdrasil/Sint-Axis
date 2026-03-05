import { System } from "./System"
import { Spine } from "./Spine"
import { Alux } from "./Alux"
import { Project } from "../modules/Project"
import { DynamicState } from "../modules/DynamicState"
import { EnergyLevel } from "../modules/EnergyLevel"
import { VitalState } from "../modules/VitalState"
import { CoherenceRegistry } from "./CoherenceRegistry"
import { ContextRoom } from "../modules/ContextRoom"
import type { ContextEntry } from "../modules/ContextRoom"
import type { SystemReport } from "./System"
import type { ISystem, ISpine, IAlux, IContextRoom, ICoherenceRegistry } from "./interfaces/Services"


export class Engine {

  private initialized: boolean = false
  private system: ISystem
  private spine: ISpine
  private alux: IAlux
  private contextRoom: IContextRoom

  constructor(deps?: {
    system?: ISystem
    spine?: ISpine
    alux?: IAlux
    contextRoom?: IContextRoom
    coherenceRegistry?: ICoherenceRegistry
  }) {
    const registry = deps?.coherenceRegistry ?? new CoherenceRegistry()
    this.system = deps?.system ?? new System(registry)
    this.spine = deps?.spine ?? new Spine()
    this.alux = deps?.alux ?? new Alux()
    this.contextRoom = deps?.contextRoom ?? new ContextRoom()
  }
  private processSystemContext(entries: ContextEntry[]): void {
    if (entries.length > 3) {
      this.contextRoom.addResponse({
        id: crypto.randomUUID(),
        source: "system",
        content: "Pattern density increasing.",
        relatedEntryIds: entries.map(e => e.id),
        timestamp: Date.now()
      })
    }
  }
  private processAluxContext(entries: ContextEntry[]): void {
    const chance = Math.random()

    if (chance < 0.1 && entries.length > 0) {
      this.contextRoom.addResponse({
        id: crypto.randomUUID(),
        source: "alux",
        content: "There might be something playful hidden here.",
        relatedEntryIds: [entries[0].id],
        timestamp: Date.now()
      })
    }
  }
  private processSpineContext(entries: ContextEntry[]): void {
    const hasRepetition = entries.length >= 2

    if (hasRepetition) {
      this.contextRoom.addResponse({
        id: crypto.randomUUID(),
        source: "spine",
        content: "This theme has appeared more than once.",
        relatedEntryIds: entries.map(e => e.id),
        timestamp: Date.now()
      })
    }
  }
  private evaluateDynamicState(project: Project): void {

    let score = 0
    const vitalState = project.getVitalState()

    // 🌱 Seed logic (híbrido)
    if (vitalState === VitalState.Seed) {

      const energy = project.getEnergyLevel()
      const constancy = project.getConstancy()

      if (energy === EnergyLevel.High && constancy > 50) {
        project.incrementGrowth()
      }

      if (project.getGrowth() >= 3) {
        project.markReadyToExplore()
      }

      if (project.isDormant()) {
        project.setDynamicState(DynamicState.Dormant)
      } else {
        project.setDynamicState(DynamicState.Planted)
      }

      return
    }

    // 🌊 Evaluación normal para estados no-Seed

    switch (vitalState) {
      case VitalState.Exploration:
        score += 10
        break
      case VitalState.ActiveDevelopment:
        score += 20
        break
      case VitalState.ActiveMaintenance:
        score += 15
        break
      case VitalState.Pause:
        score -= 10
        break
      case VitalState.Frenado:
        const hasIntent = project.hasIntendedNextState()
        const risk = project.getRiskLevel()
        const dynamic = project.getDynamicState()

        const isStrategicPause =
          hasIntent &&
          risk < 70 &&
          dynamic !== DynamicState.Critical

        if (!isStrategicPause) {
          score -= 25
        }

        break
      case VitalState.Protection:
        score -= 5
        break
      case VitalState.Closed:
        score = -100
        break
    }

    // ⚡ Energía
    switch (project.getEnergyLevel()) {
      case EnergyLevel.High:
        score += 30
        break
      case EnergyLevel.Medium:
        score += 10
        break
      case EnergyLevel.Low:
        score -= 20
        break
    }

    // ⚠ Riesgo
    const risk = project.getRiskLevel()
    score -= risk * 0.5

    // 🔁 Constancia
    const constancy = project.getConstancy()
    score += constancy * 0.4

    // 🎯 Decisión emergente
    if (score > 40) {
      project.setDynamicState(DynamicState.Aligned)
    } else if (score > 10) {
      project.setDynamicState(DynamicState.Drifting)
    } else if (score > -20) {
      project.setDynamicState(DynamicState.Tense)
    } else {
      project.setDynamicState(DynamicState.Critical)
    }
  }

  public init(): boolean {
    if (this.initialized) {
      return false
    }

    console.log("Spine Engine: Initializing...")
    this.initialized = true
    return true
  }
  private processContextRoom(): void {
    const unprocessed = this.contextRoom.getUnprocessedEntries()

    if (unprocessed.length === 0) return

    this.processSystemContext(unprocessed)
    this.processSpineContext(unprocessed)
    this.processAluxContext(unprocessed)

    this.contextRoom.markProcessed(unprocessed.map(e => e.id))
  }
  public run(projects: Project[]): {
    systemReport: SystemReport
    spineMessage: string | null
    aluxMessage: string | null
    projects: Project[]
  } {

    if (!this.initialized) {
      throw new Error("Engine not initialized")
    }

    // 1️⃣ Evaluar estados dinámicos
    projects.forEach(project => {
      this.evaluateDynamicState(project)
    })

    // 2️⃣ Evaluación arquitectónica (vista aérea)
    const systemReport = this.system.evaluateAlignment(projects)
    this.processContextRoom()

    // 3️⃣ Interpretación emocional
    const spineMessage = this.spine.interpret(systemReport)

    // 4️⃣ Presencia opcional
    const aluxMessage = this.alux.maybeAppear()

    return {
      systemReport,
      spineMessage,
      aluxMessage,
      projects
    }
  }
}