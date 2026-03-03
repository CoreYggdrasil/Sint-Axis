import { Constancy } from "./Constancy"
import { DynamicState } from "./DynamicState"
import { EnergyLevel } from "./EnergyLevel"
import { RiskLevel } from "./RiskLevel"
import { VitalState } from "./VitalState"
export const ecosystemStages = [
  "seed",        // 🌱 Idea con intención, sin presión estructural
  "gestation",   // 🌿 Toma forma, recursos mínimos
  "alive",       // 🌳 Identidad propia, organismo real
  "latent",      // 🍂 Puede reactivarse
  "closed"       // 🪵 Cierre definitivo
] as const


export type EcosystemStage = typeof ecosystemStages[number] 
export class Project {
  public readonly name: string
  public readonly intentionOriginal: string
  public intentionCurrent: string

  private vitalState: VitalState
  private intendedNextVitalState?: VitalState
  private manuallyDormant: boolean = false
  private dynamicState: DynamicState
  private energyLevel: EnergyLevel
  private riskLevel: number
  private constancy: Constancy
  private incoherenceCounter: number = 0
  private growthCounter: number = 0
  private readyToExplore: boolean = false
  private dependencies: string[] = []
  private ecosystemStage: EcosystemStage

  constructor(
    name: string,
    intentionOriginal: string,
    intentionCurrent: string,
    initialVitalState: VitalState,
    energyLevel: EnergyLevel,
    riskLevel: RiskLevel,
    constancy: Constancy,
    ecosystemStage: EcosystemStage
  ) {
    this.name = name
    this.intentionOriginal = intentionOriginal
    this.intentionCurrent = intentionCurrent
    this.vitalState = initialVitalState
    this.dynamicState = DynamicState.Aligned
    this.energyLevel = energyLevel
    this.riskLevel = riskLevel
    this.constancy = constancy
    this.ecosystemStage = ecosystemStage
  }
  public getEcosystemStage(): EcosystemStage {
  return this.ecosystemStage
}

  public setEcosystemStage(stage: EcosystemStage): void {
  this.ecosystemStage = stage
}
  public setIntendedNextVitalState(state: VitalState) {
    this.intendedNextVitalState = state
  }
  public isBlocked(): boolean {
    return this.dependencies.length > 0
  }
  public addDependency(projectName: string) {
    this.dependencies.push(projectName)
  }

  public getDependencies(): string[] {
    return this.dependencies
  }
  public markReadyToExplore() {
    this.readyToExplore = true
  }

  public isReadyToExplore(): boolean {
    return this.readyToExplore
  }

  public clearReadyToExplore() {
    this.readyToExplore = false
  }
  public setDormant(value: boolean) {
    this.manuallyDormant = value
  }
  public isDormant(): boolean {
    return this.manuallyDormant
  }
  public getIncoherenceCounter(): number {
    return this.incoherenceCounter
  }
  public getEnergyLevel(): EnergyLevel {
    return this.energyLevel
  }
  public getVitalState(): VitalState {
    return this.vitalState
  }

  public getDynamicState(): DynamicState {
    return this.dynamicState
  }

  public setDynamicState(state: DynamicState): void {
    this.dynamicState = state
  }
  public getRiskLevel(): number {
    return this.riskLevel
  }
  public getConstancy():
    Constancy {
    return this.constancy
  }
  public incrementGrowth(): void {
    this.growthCounter += 1
  }

  public getGrowth(): number {
    return this.growthCounter
  }
  public getIntendedNextVitalState(): VitalState | undefined {
    return this.intendedNextVitalState
  }
  public hasIntendedNextState(): boolean {
    return this.intendedNextVitalState !== undefined
  }
  public increaseRisk(amount: number) {
    const modifier = 1 - (this.constancy / 100)
    const newRisk = this.riskLevel + amount * modifier

    this.riskLevel = Math.min(RiskLevel.Critical, newRisk as RiskLevel)
  }
}