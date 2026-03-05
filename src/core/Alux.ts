import type { ContextEntry, ContextRoom } from "../modules/ContextRoom"
import type { IAlux } from "./interfaces/Services"

export class Alux implements IAlux {
  private greetings = ["Hola", "Ey", "Aquí", "Presente"]

  public maybeAppear(): string | null {
    const chance = Math.random()

    if (chance > 0.03) return null

    const greeting =
      this.greetings[Math.floor(Math.random() * this.greetings.length)]

    return `${greeting} ✨`
  }
  public processContext(entries: ContextEntry[], contextRoom: ContextRoom): void {
    const chance = Math.random()

    if (chance < 0.08 && entries.length > 0) {
      contextRoom.addResponse({
        id: crypto.randomUUID(),
        source: "alux",
        content: "There might be something playful hidden here.",
        relatedEntryIds: [entries[0].id],
        timestamp: Date.now()
      })
    }
  }
}
