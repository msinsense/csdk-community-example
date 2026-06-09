import type React from "react";
import { cn } from "../utils/tailwind.helper";

export type IndicatorVariant =
  | "success"
  | "warning"
  | "danger"
  | "neutral"
  | "info";

export type TrendKind = "up" | "down" | "neutral" | "unavailable";

export interface IndicatorTrend {
  kind: TrendKind;
  label: string;
}

export interface IndicatorCardProps {
  title: string;
  value: string;
  variant?: IndicatorVariant;
  /** 0–100; omit to hide the progress bar */
  progress?: number;
  progressMinLabel?: string;
  progressMaxLabel?: string;
  /** Shown above the progress bar on the right (e.g. "57%") */
  progressPercentLabel?: string;
  /** Secondary line under the main value (e.g. "of 30 total countries") */
  subtitle?: string;
  trend?: IndicatorTrend;
  className?: string;
}

const variantTokens: Record<
  IndicatorVariant,
  { border: string; bar: string; percent: string }
> = {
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
};

function TrendBadge({ trend }: { trend: IndicatorTrend }) {
  const base = "inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium";

  if (trend.kind === "up") {
    return (
      <span className={cn(base, "bg-emerald-50 text-emerald-800")}>
        <svg className="size-2.5 shrink-0" viewBox="0 0 8 8" aria-hidden>
          <path fill="currentColor" d="M4 1.5 7.5 6H.5L4 1.5z" />
        </svg>
        {trend.label}
      </span>
    );
  }

  if (trend.kind === "down") {
    return (
      <span className={cn(base, "bg-rose-50 text-rose-800")}>
        <svg
          className="size-2.5 shrink-0 rotate-180"
          viewBox="0 0 8 8"
          aria-hidden
        >
          <path fill="currentColor" d="M4 1.5 7.5 6H.5L4 1.5z" />
        </svg>
        {trend.label}
      </span>
    );
  }

  if (trend.kind === "unavailable") {
    return (
      <span className={cn(base, "bg-slate-100 text-slate-500")}>
        {trend.label}
      </span>
    );
  }

  return (
    <span className={cn(base, "bg-slate-100 text-slate-600")}>
      {trend.label}
    </span>
  );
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
  const tokens = variantTokens[variant];
  const clamped =
    progress === undefined ? undefined : Math.min(100, Math.max(0, progress));

  const showProgressLabels =
    progressMinLabel !== undefined || progressMaxLabel !== undefined;

  return (
    <div
      className={cn(
        "w-full overflow-hidden border border-slate-100 bg-white p-5 shadow-sm",
        "border-t-[4px]",
        tokens.border,
        className,
      )}
    >
      <p className="font-poppins text-xs font-semibold tracking-widest text-[#131F29]/50 uppercase">
        {title}
      </p>
      <p className="mt-1.5 text-3xl font-bold tracking-tight text-[#131F29]">
        {value}
      </p>
      {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}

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
            className="h-2 w-full overflow-hidden rounded-full bg-slate-200/90"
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
            <div className="mt-1.5 flex justify-between gap-2 text-xs text-slate-500">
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
  );
};

/** @deprecated Use IndicatorCard */
export const CustomIndicator = IndicatorCard;
export type ICustomIndicatorProps = IndicatorCardProps;
