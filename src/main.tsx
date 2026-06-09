import "./index.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { SisenseConnectionProvider } from "./hooks/useSisenseConnection";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SisenseConnectionProvider>
      <App />
    </SisenseConnectionProvider>
  </StrictMode>,
);
