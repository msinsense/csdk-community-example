import type React from "react";
import { cn } from "../utils/tailwind.helper";

export type StatusBadgeValue = "yes" | "no";

export interface StatusBadgeProps {
  value: StatusBadgeValue;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  value,
  className,
}) => {
  const isYes = value === "yes";

  return (
    <span
      className={cn(
        "inline-flex min-w-[2.25rem] items-center justify-center px-2 py-0.5 text-xs font-semibold",
        isYes ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-red-700",
        className,
      )}
    >
      {isYes ? "Yes" : "No"}
    </span>
  );
};
