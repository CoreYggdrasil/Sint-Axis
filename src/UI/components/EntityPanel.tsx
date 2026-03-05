interface EntityPanelProps {
  title: string
  message: string | null
}

export function EntityPanel({ title, message }: EntityPanelProps) {
  return (
    <div style={styles.panel}>
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  )
}

const styles = {
  panel: {
    border: "1px solid #2a2f3a",
    padding: "1rem",
    marginBottom: "1rem",
    borderRadius: "4px",
    backgroundColor: "#171a21"
  }
}