import { createContext, useContext, useState, type ReactNode } from "react";

interface SisenseConnection {
  url: string;
  token: string;
  dashboardId?: string;
}

interface SisenseConnectionContextValue {
  connection: SisenseConnection | null;
  connect: (url: string, token: string, dashboardId?: string) => void;
  disconnect: () => void;
}

const SisenseConnectionContext =
  createContext<SisenseConnectionContextValue | null>(null);

export function SisenseConnectionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [connection, setConnection] = useState<SisenseConnection | null>(null);

  function connect(url: string, token: string, dashboardId?: string) {
    setConnection({
      url: url.trim().replace(/\/$/, ""),
      token: token.trim(),
      dashboardId: dashboardId?.trim() || undefined,
    });
  }

  function disconnect() {
    setConnection(null);
  }

  return (
    <SisenseConnectionContext.Provider
      value={{ connection, connect, disconnect }}
    >
      {children}
    </SisenseConnectionContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSisenseConnection() {
  const ctx = useContext(SisenseConnectionContext);
  if (!ctx)
    throw new Error(
      "useSisenseConnection must be used inside SisenseConnectionProvider",
    );
  return ctx;
}
