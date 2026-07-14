import { createContext, useContext, useState, type ReactNode } from "react"

interface HighContrastContextValue {
  enabled: boolean
  toggle: () => void
}

const HighContrastContext = createContext<HighContrastContextValue | null>(null)

const STORAGE_KEY = "high-contrast-enabled"

function loadStoredPreference(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "true"
  } catch {
    return false
  }
}

export function HighContrastProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(loadStoredPreference)

  function toggle() {
    setEnabled((prev) => {
      const next = !prev
      sessionStorage.setItem(STORAGE_KEY, String(next))
      return next
    })
  }

  return (
    <HighContrastContext.Provider value={{ enabled, toggle }}>
      {children}
    </HighContrastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useHighContrast() {
  const ctx = useContext(HighContrastContext)
  if (!ctx) throw new Error("useHighContrast must be used inside HighContrastProvider")
  return ctx
}
