import { createContext, useContext, useState, type ReactNode } from "react"

interface SisenseConnection {
  url: string
  token: string
  dashboardId?: string
}

interface SisenseConnectionContextValue {
  connection: SisenseConnection | null
  connect: (url: string, token: string, dashboardId?: string) => void
  disconnect: () => void
}

const SisenseConnectionContext = createContext<SisenseConnectionContextValue | null>(null)

const STORAGE_KEY = "sisense-connection"

function loadStoredConnection(): SisenseConnection | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as SisenseConnection) : null
  } catch {
    return null
  }
}

export function SisenseConnectionProvider({ children }: { children: ReactNode }) {
  const [connection, setConnection] = useState<SisenseConnection | null>(loadStoredConnection)

  function connect(url: string, token: string, dashboardId?: string) {
    const next: SisenseConnection = {
      url: url.trim().replace(/\/$/, ""),
      token: token.trim(),
      dashboardId: dashboardId?.trim() || undefined,
    }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setConnection(next)
  }

  function disconnect() {
    sessionStorage.removeItem(STORAGE_KEY)
    setConnection(null)
  }

  return (
    <SisenseConnectionContext.Provider value={{ connection, connect, disconnect }}>
      {children}
    </SisenseConnectionContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSisenseConnection() {
  const ctx = useContext(SisenseConnectionContext)
  if (!ctx) throw new Error("useSisenseConnection must be used inside SisenseConnectionProvider")
  return ctx
}
