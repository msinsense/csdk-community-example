import { useHighContrast } from "../hooks/useHighContrast"
import { cn } from "../utils/tailwind.helper"

const ContrastIcon = () => (
  <svg className="size-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-1.5a6.5 6.5 0 0 1 0-13v13Z"
      clipRule="evenodd"
    />
  </svg>
)

export interface HighContrastButtonProps {
  className?: string
}

export function HighContrastButton({ className }: HighContrastButtonProps) {
  const { enabled: highContrastEnabled, toggle: toggleHighContrast } = useHighContrast()

  return (
    <button
      type="button"
      onClick={toggleHighContrast}
      aria-pressed={highContrastEnabled}
      className={cn(
        "flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors",
        highContrastEnabled
          ? "border-white bg-white text-black hover:bg-white/90"
          : "border-[#1DE4EB]/30 bg-[#1DE4EB]/10 text-[#94F5F0] hover:bg-[#1DE4EB]/20 hover:text-white",
        className,
      )}
    >
      <ContrastIcon />
      High contrast{highContrastEnabled ? ": on" : ""}
    </button>
  )
}
