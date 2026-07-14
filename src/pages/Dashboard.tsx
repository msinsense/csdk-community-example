import { useState } from "react"
import { useSisenseConnection } from "../hooks/useSisenseConnection"
import { useHighContrast } from "../hooks/useHighContrast"
import { ReportHeader } from "../components/ReportHeader"
import { cn } from "../utils/tailwind.helper"
import { ReportTab } from "../components/tabs/ReportTab"
import { CustomWidgetTab } from "../components/tabs/CustomWidgetTab"
import { SandboxTab } from "../components/tabs/SandboxTab"

type Tab = "report" | "custom-widget" | "sandbox"

const STORAGE_KEY = "active-tab"

function loadStoredTab(): Tab | null {
  try {
    return sessionStorage.getItem(STORAGE_KEY) as Tab | null
  } catch {
    return null
  }
}

export function Dashboard({ onConfig }: { onConfig: () => void }) {
  const { connection } = useSisenseConnection()
  const { enabled: highContrastEnabled } = useHighContrast()

  const tabs: { id: Tab; label: string; disabled?: boolean }[] = [
    { id: "report", label: "ECommerce Report" },
    {
      id: "custom-widget",
      label: "Custom Widget",
      disabled: !connection?.dashboardId,
    },
    ...(import.meta.env.DEV ? [{ id: "sandbox" as const, label: "Sandbox" }] : []),
  ]

  const [activeTab, setActiveTabState] = useState<Tab>(() => {
    const stored = loadStoredTab()
    const isValid = stored && tabs.some((tab) => tab.id === stored && !tab.disabled)
    return isValid ? stored : "report"
  })

  function setActiveTab(tab: Tab) {
    setActiveTabState(tab)
    try {
      sessionStorage.setItem(STORAGE_KEY, tab)
    } catch {}
  }

  return (
    <div className={cn("min-h-screen", highContrastEnabled ? "bg-white" : "bg-[#F2F4F4]")}>
      <ReportHeader
        title="Sample ECommerce Summary"
        description="Compose SDK · custom components demo"
        periodLabel="DATA SOURCE"
        periodValue="Sample ECommerce"
        onConfig={onConfig}
        highContrastEnabled={highContrastEnabled}
      />

      {/* Tab bar */}
      <div
        className={cn(
          "border-b bg-white shadow-sm",
          highContrastEnabled ? "border-black" : "border-[#131F29]/10",
        )}
      >
        <div className="mx-auto flex max-w-350 px-4 sm:px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              disabled={tab.disabled}
              onClick={() => !tab.disabled && setActiveTab(tab.id)}
              title={
                tab.disabled
                  ? "Set a Dashboard ID on the connect screen to enable this tab"
                  : undefined
              }
              className={cn(
                "font-poppins relative px-5 py-4 text-sm font-medium tracking-wide transition-colors",
                "disabled:cursor-not-allowed disabled:opacity-35",
                activeTab === tab.id
                  ? highContrastEnabled
                    ? "text-black after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.75 after:bg-black"
                    : "text-[#131F29] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.75 after:bg-[#1DE4EB]"
                  : highContrastEnabled
                    ? "text-black/70 hover:text-black"
                    : "text-[#131F29]/50 hover:text-[#131F29]/80",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "report" && <ReportTab />}
      {activeTab === "custom-widget" && <CustomWidgetTab />}
      {activeTab === "sandbox" && <SandboxTab />}
    </div>
  )
}
