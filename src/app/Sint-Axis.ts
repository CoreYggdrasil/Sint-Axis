import { Engine } from "../core/Engine"
import { createDefaultDependencies } from "../core/di"
import { Constancy } from "../modules/Constancy"
import { EnergyLevel } from "../modules/EnergyLevel"
import { Project } from "../modules/Project"
import { VitalState } from "../modules/VitalState"
import { RiskLevel } from "../modules/RiskLevel"

export class SintAxis {
  private engine: Engine

  constructor() {
    const deps = createDefaultDependencies()
    this.engine = new Engine({
      system: deps.system,
      spine: deps.spine,
      alux: deps.alux,
      contextRoom: deps.contextRoom,
      coherenceRegistry: deps.coherenceRegistry
    })
    this.engine.init()
  }

  public runSimulation() {
    const project = new Project(
      "Prototype",
      "Build adaptive system",
      "Refine dynamic behaviour",
      VitalState.ActiveDevelopment,
      EnergyLevel.High,
      RiskLevel.Controlled,
      Constancy.Stable,
      "alive"
    )

    return this.engine.run([project])
  }
}