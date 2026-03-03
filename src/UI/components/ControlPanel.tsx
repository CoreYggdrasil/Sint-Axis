interface ControlPanelProps {
  onRun: () => void
}

export function ControlPanel({ onRun }: ControlPanelProps) {
  return (
    <button style={styles.button} onClick={onRun}>
      Initiate Cycle
    </button>
  )
}

const styles = {
  button: {
    marginTop: "1.5rem",
    padding: "0.8rem 1.5rem",
    backgroundColor: "#1e2530",
    color: "#fff",
    border: "1px solid #2f3a4d",
    cursor: "pointer"
  }
}