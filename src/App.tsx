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
import { createDefaultDependencies } from "./core/di"
import type { SystemReport } from "./core/System"
function App() {
  const [systemReport, setSystemReport] = useState<SystemReport | null>(null)
  const [spineMessage, setSpineMessage] = useState<string | null>(null)
  const [aluxMessage, setAluxMessage] = useState<string | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [{ engine, deps }] = useState(() => {
    const deps = createDefaultDependencies()
    const engine = new Engine({
      system: deps.system,
      spine: deps.spine,
      alux: deps.alux,
      contextRoom: deps.contextRoom,
      coherenceRegistry: deps.coherenceRegistry
    })
    engine.init()
    return { engine, deps }
  })
  const runSimulation = () => {
    const project = new Project(
      "Sint-Axis",
      "Govern personal ecosystem",
      "Govern precisely",
      VitalState.ActiveDevelopment,
      EnergyLevel.High,
      RiskLevel.Controlled,
      Constancy.Stable,
      "alive"
    )

    const result = engine.run([project])
    setProjects(result.projects)


    setSystemReport(result.systemReport)
    setSpineMessage(result.spineMessage)
    setAluxMessage(result.aluxMessage)
  }

  return (
    <>
      <Shell>
        <EntityPanel title="Spine" message={spineMessage} />
        <AluxPresence message={aluxMessage} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1rem" }}>
          <div>
            <h2>System Report</h2>
            {systemReport ? (
              <div>
                <p><strong>Latent opportunity:</strong> {systemReport.latentOpportunity ?? "—"}</p>
                <p><strong>Structural Tension:</strong> {String(systemReport.structuralTension ?? "—")}</p>
                <h4>Project Syntheses</h4>
                {systemReport.projectSyntheses.map(ps => (
                  <div key={ps.name} style={{ padding: "0.5rem", borderBottom: "1px solid #222" }}>
                    <strong>{ps.name}</strong>
                    <div>State: {ps.structuralState}</div>
                    <div>Strategic Pause: {String(ps.isStrategicPause)}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p>Run a cycle to generate system report.</p>
            )}
          </div>
          <div>
            <h2>Context & Signals</h2>
            <h4>ContextRoom Responses</h4>
            {deps.contextRoom.getResponses().length > 0 ? (
              deps.contextRoom.getResponses().map(r => (
                <div key={r.id} style={{ padding: "0.4rem", borderBottom: "1px dashed #222" }}>
                  <div><strong>{r.source}</strong></div>
                  <div>{r.content}</div>
                </div>
              ))
            ) : <p>No responses yet.</p>}

            <h4 style={{ marginTop: "1rem" }}>Active Signals</h4>
            {deps.coherenceRegistry.getActiveSignals().length > 0 ? (
              deps.coherenceRegistry.getActiveSignals().map(s => (
                <div key={s.id} style={{ padding: "0.4rem", borderBottom: "1px dashed #222" }}>
                  <div><strong>{s.category}</strong> — {s.description}</div>
                </div>
              ))
            ) : <p>No active signals.</p>}
          </div>
        </div>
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