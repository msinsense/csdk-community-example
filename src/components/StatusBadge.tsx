import type React from "react";
import { cn } from "../utils/tailwind.helper";
import { useHighContrast } from "../hooks/useHighContrast";

export type StatusBadgeValue = "yes" | "no";

export interface StatusBadgeProps {
  value: StatusBadgeValue;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  value,
  className,
}) => {
  const { enabled: highContrast } = useHighContrast();
  const isYes = value === "yes";

  return (
    <span
      className={cn(
        "inline-flex min-w-[2.25rem] items-center justify-center px-2 py-0.5 text-xs font-semibold",
        highContrast
          ? isYes
            ? "border border-emerald-900 bg-white text-emerald-900"
            : "border border-red-900 bg-white text-red-900"
          : isYes
            ? "bg-emerald-50 text-emerald-700"
            : "bg-rose-50 text-red-700",
        className,
      )}
    >
      {isYes ? "Yes" : "No"}
    </span>
  );
};
