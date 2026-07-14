import type React from "react"
import { cn } from "../utils/tailwind.helper"
import { useHighContrast } from "../hooks/useHighContrast"

export type IndicatorVariant = "success" | "warning" | "danger" | "neutral" | "info"

export type TrendKind = "up" | "down" | "neutral" | "unavailable"

export interface IndicatorTrend {
  kind: TrendKind
  label: string
}

export interface IndicatorCardProps {
  title: string
  value: string
  variant?: IndicatorVariant
  /** 0–100; omit to hide the progress bar */
  progress?: number
  progressMinLabel?: string
  progressMaxLabel?: string
  /** Shown above the progress bar on the right (e.g. "57%") */
  progressPercentLabel?: string
  /** Secondary line under the main value (e.g. "of 30 total countries") */
  subtitle?: string
  trend?: IndicatorTrend
  className?: string
}

const variantTokens: Record<IndicatorVariant, { border: string; bar: string; percent: string }> = {
  success: {
    border: "border-t-emerald-500",
    bar: "bg-emerald-500",
    percent: "text-emerald-600",
  },
  warning: {
    border: "border-t-amber-500",
    bar: "bg-amber-500",
    percent: "text-amber-600",
  },
  danger: {
    border: "border-t-red-600",
    bar: "bg-red-600",
    percent: "text-red-600",
  },
  neutral: {
    border: "border-t-slate-300",
    bar: "bg-slate-400",
    percent: "text-slate-500",
  },
  info: {
    border: "border-t-sky-500",
    bar: "bg-sky-500",
    percent: "text-sky-600",
  },
}

// Darker shades of the same hues, chosen so bars/borders/text clear WCAG
// AA contrast (>= 4.5:1 text, >= 3:1 non-text) against a white card.
const highContrastVariantTokens: Record<
  IndicatorVariant,
  { border: string; bar: string; percent: string }
> = {
  success: {
    border: "border-t-emerald-800",
    bar: "bg-emerald-800",
    percent: "text-emerald-900",
  },
  warning: {
    border: "border-t-amber-800",
    bar: "bg-amber-800",
    percent: "text-amber-900",
  },
  danger: {
    border: "border-t-red-800",
    bar: "bg-red-800",
    percent: "text-red-900",
  },
  neutral: {
    border: "border-t-slate-700",
    bar: "bg-slate-700",
    percent: "text-slate-900",
  },
  info: {
    border: "border-t-sky-800",
    bar: "bg-sky-800",
    percent: "text-sky-900",
  },
}

function TrendBadge({ trend }: { trend: IndicatorTrend }) {
  const { enabled: highContrast } = useHighContrast()
  const base = "inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium"

  if (trend.kind === "up") {
    return (
      <span
        className={cn(
          base,
          highContrast
            ? "border border-emerald-900 bg-white text-emerald-900"
            : "bg-emerald-50 text-emerald-800",
        )}
      >
        <svg className="size-2.5 shrink-0" viewBox="0 0 8 8" aria-hidden>
          <path fill="currentColor" d="M4 1.5 7.5 6H.5L4 1.5z" />
        </svg>
        {trend.label}
      </span>
    )
  }

  if (trend.kind === "down") {
    return (
      <span
        className={cn(
          base,
          highContrast
            ? "border border-rose-900 bg-white text-rose-900"
            : "bg-rose-50 text-rose-800",
        )}
      >
        <svg className="size-2.5 shrink-0 rotate-180" viewBox="0 0 8 8" aria-hidden>
          <path fill="currentColor" d="M4 1.5 7.5 6H.5L4 1.5z" />
        </svg>
        {trend.label}
      </span>
    )
  }

  if (trend.kind === "unavailable") {
    return (
      <span
        className={cn(
          base,
          highContrast
            ? "border border-slate-900 bg-white text-slate-900"
            : "bg-slate-100 text-slate-500",
        )}
      >
        {trend.label}
      </span>
    )
  }

  return (
    <span
      className={cn(
        base,
        highContrast
          ? "border border-slate-900 bg-white text-slate-900"
          : "bg-slate-100 text-slate-600",
      )}
    >
      {trend.label}
    </span>
  )
}

export const IndicatorCard: React.FC<IndicatorCardProps> = ({
  title,
  value,
  variant = "warning",
  progress,
  progressMinLabel,
  progressMaxLabel,
  progressPercentLabel,
  subtitle,
  trend,
  className,
}) => {
  const { enabled: highContrast } = useHighContrast()
  const tokens = (highContrast ? highContrastVariantTokens : variantTokens)[variant]
  const clamped = progress === undefined ? undefined : Math.min(100, Math.max(0, progress))

  const showProgressLabels = progressMinLabel !== undefined || progressMaxLabel !== undefined

  const ariaLabel = [
    title,
    value,
    subtitle,
    progressPercentLabel && `${progressPercentLabel} of goal`,
    trend?.label,
  ]
    .filter(Boolean)
    .join(", ")

  return (
    <div
      tabIndex={0}
      role="group"
      aria-label={ariaLabel}
      className={cn(
        "w-full overflow-hidden border bg-white p-5 shadow-sm",
        "border-t-[4px] outline-none transition focus-visible:ring-2 focus-visible:ring-inset",
        highContrast
          ? "border-black focus-visible:ring-black"
          : "border-slate-100 focus-visible:ring-[#1DE4EB]",
        tokens.border,
        className,
      )}
    >
      <p
        className={cn(
          "font-poppins text-xs font-semibold tracking-widest uppercase",
          highContrast ? "text-black" : "text-[#131F29]/50",
        )}
      >
        {title}
      </p>
      <p className="mt-1.5 text-3xl font-bold tracking-tight text-[#131F29]">{value}</p>
      {subtitle && (
        <p className={cn("mt-0.5 text-sm", highContrast ? "text-black" : "text-slate-500")}>
          {subtitle}
        </p>
      )}

      {clamped !== undefined && (
        <div className="mt-4">
          {progressPercentLabel && (
            <div className="mb-1 flex justify-end">
              <span className={cn("text-sm font-semibold", tokens.percent)}>
                {progressPercentLabel}
              </span>
            </div>
          )}
          <div
            className={cn(
              "h-2 w-full overflow-hidden rounded-full",
              highContrast ? "border border-black bg-white" : "bg-slate-200/90",
            )}
            role="progressbar"
            aria-valuenow={clamped}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className={cn(
                "h-full rounded-full transition-[width] duration-300 ease-out",
                tokens.bar,
              )}
              style={{ width: `${clamped}%` }}
            />
          </div>
          {showProgressLabels && (
            <div
              className={cn(
                "mt-1.5 flex justify-between gap-2 text-xs",
                highContrast ? "text-black" : "text-slate-500",
              )}
            >
              <span>{progressMinLabel ?? ""}</span>
              <span className="text-right">{progressMaxLabel ?? ""}</span>
            </div>
          )}
        </div>
      )}

      {trend && (
        <div className={cn(clamped !== undefined ? "mt-3" : "mt-4")}>
          <TrendBadge trend={trend} />
        </div>
      )}
    </div>
  )
}

/** @deprecated Use IndicatorCard */
export const CustomIndicator = IndicatorCard
export type ICustomIndicatorProps = IndicatorCardProps
