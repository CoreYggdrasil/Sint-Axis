import type { SystemReport, StructuralSuggestion } from "./System"
import type { ContextEntry, ContextRoom } from "../modules/ContextRoom"


export class Spine {

  interpret(report: SystemReport): string | null {
    const {
      projectSyntheses,
      structuralTension,
      criticalFlags,
      structuralSuggestions
    } = report

    // 1️⃣ Estado crítico
    if (criticalFlags.length > 0) {
      return this.buildCriticalMessage(criticalFlags)
    }

    // 2️⃣ Tensión estructural real
    if (structuralTension >= 0.7) {
      return this.buildTensionMessage(structuralTension)
    }

    // 3️⃣ Sugerencias estructurales significativas
    const significantSuggestions = structuralSuggestions.filter(
      s => s.severity === "high"
    )

    if (significantSuggestions.length > 0) {
      return this.buildSuggestionMessage(significantSuggestions)
    }

    // 4️⃣ Incoherencias relevantes en síntesis
    const incoherentProjects = projectSyntheses.filter(
      p => p.isBlocked || p.isCritical
    )

    if (incoherentProjects.length > 0) {
      return this.buildIncoherenceMessage(incoherentProjects)
    }

    // 5️⃣ Silencio válido
    return null
  }

  private buildCriticalMessage(flags: string[]): string {
    return `Estado crítico detectado: ${flags.join(", ")}`
  }

  private buildTensionMessage(tension: number): string {
    return `Tensión estructural elevada (${(tension * 100).toFixed(0)}%).`
  }

  private buildSuggestionMessage(
    suggestions: StructuralSuggestion[]
  ): string {
    return suggestions.map(s => s.message).join(" ")
  }

  private buildIncoherenceMessage(projects: any[]): string {
    const names = projects.map(p => p.name).join(", ")
    return `Incoherencia estructural detectada en: ${names}.`
  }
  public processContext(entries: ContextEntry[], contextRoom: ContextRoom): void {
  const hasRepetition = entries.length > 2

  if (hasRepetition) {
    contextRoom.addResponse({
      id: crypto.randomUUID(),
      source: "spine",
      content: "This theme has appeared more than once.",
      relatedEntryIds: entries.map(e => e.id),
      timestamp: Date.now()
    })
  }
}
} 

