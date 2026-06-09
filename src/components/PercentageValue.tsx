import type React from "react";
import { cn } from "../utils/tailwind.helper";

export type PercentLevel = "high" | "medium" | "low";

const levelStyles: Record<PercentLevel, string> = {
  high: "text-emerald-600 font-semibold",
  medium: "text-amber-600 font-semibold",
  low: "text-red-600 font-semibold",
};

// eslint-disable-next-line react-refresh/only-export-components
export function percentLevelFromValue(value: number): PercentLevel {
  if (value >= 75) return "high";
  if (value >= 50) return "medium";
  return "low";
}

export interface PercentageValueProps {
  value: string;
  level?: PercentLevel;
  className?: string;
}

export const PercentageValue: React.FC<PercentageValueProps> = ({
  value,
  level = "high",
  className,
}) => <span className={cn(levelStyles[level], className)}>{value}</span>;
