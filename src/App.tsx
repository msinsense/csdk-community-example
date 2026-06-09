import { useState } from "react";
import { useSisenseConnection } from "./hooks/useSisenseConnection";
import { ConnectScreen } from "./pages/ConnectScreen";
import { SisenseContextProvider } from "@sisense/sdk-ui";
import { Dashboard } from "./pages/Dashboard";

export function App() {
  const { connection } = useSisenseConnection();
  const [isConfiguring, setIsConfiguring] = useState(false);

  if (!connection || isConfiguring) {
    return (
      <ConnectScreen
        initialUrl={connection?.url}
        initialToken={connection?.token}
        initialDashboardId={connection?.dashboardId}
        onCancel={connection ? () => setIsConfiguring(false) : undefined}
        onConnected={() => setIsConfiguring(false)}
      />
    );
  }

  return (
    <SisenseContextProvider url={connection.url} token={connection.token}>
      <Dashboard onConfig={() => setIsConfiguring(true)} />
    </SisenseContextProvider>
  );
}
