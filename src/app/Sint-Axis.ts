import { Engine } from "../core/Engine"
import { Constancy } from "../modules/Constancy"
import { EnergyLevel } from "../modules/EnergyLevel"
import { Project } from "../modules/Project"
import { VitalState } from "../modules/VitalState"
import { RiskLevel } from "../modules/RiskLevel"

export class SintAxis {
  private engine: Engine

  constructor() {
    this.engine = new Engine()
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
      Constancy.Stable
    )

    return this.engine.run ([project])
  }
}