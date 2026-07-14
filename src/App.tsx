import { useState } from "react"
import { useSisenseConnection } from "./hooks/useSisenseConnection"
import { useHighContrast } from "./hooks/useHighContrast"
import { ConnectScreen } from "./pages/ConnectScreen"
import { SisenseContextProvider, ThemeProvider } from "@sisense/sdk-ui"
import { Dashboard } from "./pages/Dashboard"
import { highContrastTheme } from "./theme/highContrastTheme"

export function App() {
  const { connection } = useSisenseConnection()
  const { enabled: highContrastEnabled } = useHighContrast()
  const [isConfiguring, setIsConfiguring] = useState(false)

  if (!connection || isConfiguring) {
    return (
      <ConnectScreen
        initialUrl={connection?.url}
        initialToken={connection?.token}
        initialDashboardId={connection?.dashboardId}
        onCancel={connection ? () => setIsConfiguring(false) : undefined}
        onConnected={() => setIsConfiguring(false)}
      />
    )
  }

  return (
    <SisenseContextProvider
      url={connection.url}
      token={connection.token}
      appConfig={{
        accessibilityConfig: {
          enabled: true,
        },
      }}
    >
      <ThemeProvider theme={highContrastEnabled ? highContrastTheme : undefined}>
        <Dashboard onConfig={() => setIsConfiguring(true)} />
      </ThemeProvider>
    </SisenseContextProvider>
  )
}
