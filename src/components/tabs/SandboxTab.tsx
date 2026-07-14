import { useHighContrast } from "../../hooks/useHighContrast"
import { cn } from "../../utils/tailwind.helper"

export function SandboxTab() {
  const { enabled: highContrast } = useHighContrast()

  return (
    <div className="mx-auto max-w-350 px-4 py-8 sm:px-6">
      <div
        className={cn(
          "border bg-white px-6 py-5 shadow-sm",
          highContrast ? "border-black" : "border-[#1DE4EB]/30",
        )}
      >
        <h2 className={cn("text-lg font-semibold", highContrast ? "text-black" : "text-[#131F29]")}>
          Sandbox
        </h2>
        <p className={cn("mt-1 text-sm", highContrast ? "text-black" : "text-slate-500")}>
          Dev-only scratch space. Only visible in local development, use it to try things out
          without touching the other tabs.
        </p>
      </div>
    </div>
  )
}
