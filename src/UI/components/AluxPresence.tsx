interface AluxPresenceProps {
  message: string | null
}

export function AluxPresence({ message }: AluxPresenceProps) {
  if (!message) return null

  return (
    <div style={styles.alux}>
      ✨ {message}
    </div>
  )
}

const styles = {
  alux: {
    marginTop: "1rem",
    padding: "1rem",
    border: "1px dashed #888",
    opacity: 0.85
  }
}