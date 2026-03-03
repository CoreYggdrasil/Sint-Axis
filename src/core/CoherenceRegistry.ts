import type { Trend } from "./types"
import { signalCategories } from "./types"
export interface CoherenceSignal {
  id: string
  description: string
  category: SignalCategory
  timestamp: number
  resolved: boolean
}
export type SignalCategory =
  | "risk"
  | "tension"
  | "opportunity"
  | "blockage"
export class CoherenceRegistry {
  private signals: CoherenceSignal[] = []

  register(signal: CoherenceSignal) {
    this.signals.push(signal)
  }

  resolve(id: string) {
    const signal = this.signals.find(s => s.id === id)
    if (signal) signal.resolved = true
  }

  getActiveSignals(): CoherenceSignal[] {
    return this.signals.filter(s => !s.resolved)
  }

  getAll(): CoherenceSignal[] {
    return this.signals

  }
  existsActive(id: string): boolean {
    return this.signals.some(s => s.id === id && !s.resolved)
  }
  countActiveByCategory(category: CoherenceSignal["category"]): number {
    return this.signals.filter(
      s => s.category === category && !s.resolved
    ).length

  }
  calculateStructuralTension(): number {
    const weights: Record<SignalCategory, number> = {
      risk: 2,
      tension: 1,
      opportunity: -1,
      blockage: 3
    }

    return signalCategories.reduce((total, category) => {
      const active = this.countActiveByCategory(category)
      return total + active * weights[category]
    }, 0)
  }

  getTrend(category: CoherenceSignal["category"]): Trend {
    const recent = this.signals
      .filter(s => s.category === category)
      .slice(-5)

    if (recent.length < 2) return "stable"

    const unresolved = recent.filter(s => !s.resolved).length

    if (unresolved > recent.length / 2) return "rising"
    if (unresolved === 0) return "falling"
    return "stable"
  }

}