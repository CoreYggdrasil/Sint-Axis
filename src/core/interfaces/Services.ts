import type { ContextEntry, ContextResponse } from "../../modules/ContextRoom"

export interface IAlux {
  maybeAppear(): string | null
  processContext(entries: ContextEntry[], contextRoom: IContextRoom): void
}

export interface ISpine {
  interpret(report: any): string | null
}

export interface ISystem {
  evaluateAlignment(state: any): Promise<any> | any
}

export interface IContextRoom {
  addEntry(entry: ContextEntry): void
  addResponse(response: ContextResponse): void
  getUnprocessedEntries(): ContextEntry[]
  markProcessed(entryIds: string[]): void
  getResponses(): ContextResponse[]
}

export interface ICoherenceRegistry {
  register(signal: any): void
  resolve(id: string): void
  getActiveSignals(): any[]
  getAll(): any[]
  existsActive(id: string): boolean
  countActiveByCategory(category: string): number
  calculateStructuralTension(): number
  getTrend(category: string): any
}
