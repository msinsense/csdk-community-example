import type React from "react"
import { cn } from "../utils/tailwind.helper"
import { useHighContrast } from "../hooks/useHighContrast"
import type { IndicatorVariant } from "./IndicatorCard"

export interface TopPerformerItemProps {
  rank: number
  name: string
  subtitle: string
  value: string | number
  metricLabel: string
  /** 0–100 for the thin graded progress bar */
  metricPercent: number
  metricVariant?: Extract<IndicatorVariant, "success" | "warning" | "danger">
  className?: string
}

const metricBarStyles: Record<NonNullable<TopPerformerItemProps["metricVariant"]>, string> = {
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-600",
}

// Darker shades so the bar clears the 3:1 non-text contrast minimum against white.
const highContrastMetricBarStyles: Record<
  NonNullable<TopPerformerItemProps["metricVariant"]>,
  string
> = {
  success: "bg-emerald-800",
  warning: "bg-amber-800",
  danger: "bg-red-800",
}

export const TopPerformerItem: React.FC<TopPerformerItemProps> = ({
  rank,
  name,
  subtitle,
  value,
  metricLabel,
  metricPercent,
  metricVariant = "success",
  className,
}) => {
  const { enabled: highContrast } = useHighContrast()
  const clamped = Math.min(100, Math.max(0, metricPercent))
  const barStyles = highContrast ? highContrastMetricBarStyles : metricBarStyles

  return (
    <div className={cn("flex gap-3 border-b border-slate-100 py-3 last:border-b-0", className)}>
      <span
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
          highContrast
            ? "border border-slate-900 bg-white text-slate-900"
            : "bg-slate-100 text-slate-600",
        )}
        aria-hidden
      >
        {rank}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900">{name}</p>
        <p className="truncate text-xs text-slate-500">{subtitle}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-sm font-bold text-slate-900">{value}</p>
        <p className="mt-0.5 text-[10px] text-slate-500">{metricLabel}</p>
        <div className="mt-1 h-1 w-16 overflow-hidden rounded-full bg-slate-200">
          <div
            className={cn("h-full rounded-full", barStyles[metricVariant])}
            style={{ width: `${clamped}%` }}
          />
        </div>
      </div>
    </div>
  )
}
