import { DashboardById, useCustomWidgets } from "@sisense/sdk-ui"
import { DashboardTopPerformersWidget } from "../DashboardTopPerformersWidget"
import { useSisenseConnection } from "../../hooks/useSisenseConnection"
import { useHighContrast } from "../../hooks/useHighContrast"
import { cn } from "../../utils/tailwind.helper"

const HISTOGRAM_WIDGET_TYPE = "histogramwidget"

export function CustomWidgetTab() {
  const { connection } = useSisenseConnection()
  const { enabled: highContrast } = useHighContrast()
  const { registerCustomWidget } = useCustomWidgets()

  registerCustomWidget(HISTOGRAM_WIDGET_TYPE, DashboardTopPerformersWidget)

  if (!connection?.dashboardId) {
    const stepBadge = cn(
      "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold",
      highContrast ? "border border-black bg-white text-black" : "bg-[#1DE4EB]/20 text-[#1DE4EB]",
    )

    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div
          className={cn(
            "border bg-white px-8 py-10 shadow-sm",
            highContrast ? "border-black" : "border-[#1DE4EB]/30",
          )}
        >
          <div
            className={cn(
              "mx-auto mb-4 flex size-12 items-center justify-center rounded-full",
              highContrast ? "border border-black bg-white" : "bg-[#94F5F0]/20",
            )}
          >
            <svg
              className={cn("size-6", highContrast ? "text-black" : "text-[#1DE4EB]")}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
            </svg>
          </div>

          <h2
            className={cn("text-lg font-semibold", highContrast ? "text-black" : "text-[#131F29]")}
          >
            No Dashboard Configured
          </h2>
          <p className={cn("mt-2 text-sm", highContrast ? "text-black" : "text-slate-500")}>
            To use this tab, go back to{" "}
            <strong className={highContrast ? "text-black" : "text-[#131F29]"}>Config</strong> and
            enter a Dashboard ID.
          </p>

          <div
            className={cn(
              "mt-6 px-5 py-4 text-left text-xs",
              highContrast
                ? "border border-black bg-white text-black"
                : "bg-[#F2F4F4] text-slate-600",
            )}
          >
            <p className={cn("font-semibold", highContrast ? "text-black" : "text-[#131F29]")}>
              How this works
            </p>
            <ol className="mt-2 space-y-1.5">
              <li className="flex gap-2">
                <span className={stepBadge}>1</span>
                Add a <strong>Histogram</strong> widget to any Sisense dashboard.
              </li>
              <li className="flex gap-2">
                <span className={stepBadge}>2</span>
                Copy the dashboard OID from the Sisense URL.
              </li>
              <li className="flex gap-2">
                <span className={stepBadge}>3</span>
                Paste it into the <strong>Dashboard ID</strong> field on the connect screen.
              </li>
              <li className="flex gap-2">
                <span className={stepBadge}>4</span>
                The Histogram widget will be replaced here by the <strong>
                  Top Performers
                </strong>{" "}
                component — a fully custom React widget.
              </li>
            </ol>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full">
      <DashboardById dashboardOid={connection.dashboardId} />
    </div>
  )
}
