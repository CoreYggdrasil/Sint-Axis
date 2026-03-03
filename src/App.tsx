import { useState } from "react"
import { Engine } from "./core/Engine"
import { Constancy } from "./modules/Constancy"
import { EnergyLevel } from "./modules/EnergyLevel"
import { Project } from "./modules/Project"
import { RiskLevel } from "./modules/RiskLevel"
import { VitalState } from "./modules/VitalState"
import { AluxPresence } from "./UI/components/AluxPresence"
import { ControlPanel } from "./UI/components/ControlPanel"
import { EntityPanel } from "./UI/components/EntityPanel"
import { Shell } from "./UI/layout/Shell"
function App() {
  const [systemMessage, setSystemMessage] = useState("—")
  const [spineMessage, setSpineMessage] = useState("—")
  const [aluxMessage, setAluxMessage] = useState<string | null>(null)
  const [projects, setProjects]
    = useState<Project[]>([])
  const runSimulation = () => {
    const project = new Project(
      "Sint-Axis",
      "Govern personal ecosystem",
      "Govern precisely",
      VitalState.ActiveDevelopment,
      EnergyLevel.High,
      RiskLevel.Controlled,
      Constancy.Stable
    )

    const engine = new Engine()
    engine.init()
    const result = engine.run([project])
    setProjects(result.projects)


    setSystemMessage(
  result.systemReport.structuralTension ??
  result.systemReport.latentOpportunity ??
  result.systemReport.architecturalObservation ??
  "System stable."
)
    setSpineMessage(result.spineMessage)
    setAluxMessage(result.aluxMessage)
  }

   return (
  <>
    <Shell>
      <EntityPanel title="System" message={systemMessage} />
      <EntityPanel title="Spine" message={spineMessage} />
      <AluxPresence message={aluxMessage} />
      <ControlPanel onRun={runSimulation} />
    </Shell>

    {projects.map(p => (
      <div key={p.name}>
        <p>Vital: {p.getVitalState()}</p>
        <p>Dynamic: {p.getDynamicState()}</p>
      </div>
    ))}
  </>
)
  } 
  export default App