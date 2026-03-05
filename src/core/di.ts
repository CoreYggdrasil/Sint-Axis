import { CoherenceRegistry } from "./CoherenceRegistry"
import { System } from "./System"
import { Spine } from "./Spine"
import { Alux } from "./Alux"
import { ContextRoom } from "../modules/ContextRoom"
import type { ISystem, ISpine, IAlux, IContextRoom, ICoherenceRegistry } from "./interfaces/Services"
import { Engine } from "./Engine"

export function createDefaultDependencies(): {
  system: ISystem
  spine: ISpine
  alux: IAlux
  contextRoom: IContextRoom
  coherenceRegistry: ICoherenceRegistry
} {
  const registry = new CoherenceRegistry()
  const system = new System(registry)
  const spine = new Spine()
  const alux = new Alux()
  const contextRoom = new ContextRoom()

  return {
    system,
    spine,
    alux,
    contextRoom,
    coherenceRegistry: registry
  }
}

export function createEngineWithDefaults() {
  const deps = createDefaultDependencies()
  return new Engine({
    system: deps.system,
    spine: deps.spine,
    alux: deps.alux,
    contextRoom: deps.contextRoom,
    coherenceRegistry: deps.coherenceRegistry
  })
}
