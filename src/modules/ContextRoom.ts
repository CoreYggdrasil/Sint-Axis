interface ContextCycle {
  year: number
  quarter: 1 | 2 | 3 | 4
  entries: ContextEntry[]
  responses: ContextResponse[]
  closed: boolean
  awaitingClosure: boolean
}
export interface ContextEntry {
  id: string
  content: string
  timestamp: number
  projectId?: string
  processed: boolean
}
export interface ContextResponse {
  id: string
  source: "system" | "spine" | "alux"
  content: string
  relatedEntryIds: string[]
  timestamp: number
}


export class ContextRoom {
  
  private cycles: ContextCycle[] = []
  private activeCycle: ContextCycle
  constructor() {
  const now = new Date()
  const year = now.getFullYear()
  const quarter = this.getQuarter(now)

  this.activeCycle = {
    year,
    quarter,
    entries: [],
    responses: [],
    closed: false,
    awaitingClosure: false
  }

  this.cycles.push(this.activeCycle)

}
private getQuarter(date: Date): 1 | 2 | 3 | 4 {
  const month = date.getMonth() + 1

  if (month <= 3) return 1
  if (month <= 6) return 2
  if (month <= 9) return 3
  return 4
} 
  private detectRepetition(entries: ContextEntry[]): boolean {
  const contents: string[] = entries.map(e => e.content.toLowerCase())
  const unique = new Set<string>(contents)
  return contents.length - unique.size >= 2
}

  public addEntry(entry: ContextEntry) {
    this.activeCycle.entries.push(entry)
  }

  public getUnprocessedEntries(): ContextEntry[] {
    return this.activeCycle.entries.filter(e => !e.processed)
  }

  public markProcessed(entryIds: string[]) {
  this.activeCycle.entries = this.activeCycle.entries.map(e =>
    entryIds.includes(e.id)
      ? { ...e, processed: true }
      : e
  )
} 

  public addResponse(response: ContextResponse) {
    this.activeCycle.responses.push(response)
  }

  public getResponses(): ContextResponse[] {
    return this.activeCycle.responses
  }
}
