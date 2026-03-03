import type { ReactNode } from "react"

interface ShellProps {
  children: ReactNode
}

export function Shell({ children }: ShellProps) {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>SINT-AXIS</h1>
      {children}
    </div>
  )
}

const styles = {
  container: {
    backgroundColor: "#0f1115",
    color: "#d6d6d6",
    minHeight: "100vh",
    padding: "3rem",
    fontFamily: "monospace"
  },
  title: {
    letterSpacing: "4px",
    marginBottom: "2rem"
  }
}