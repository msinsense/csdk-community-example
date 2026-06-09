import type React from "react";
import {
  IndicatorCard,
  type IndicatorCardProps,
  type IndicatorVariant,
} from "./IndicatorCard";

export interface OnTrackSummaryCardProps extends Pick<
  IndicatorCardProps,
  "title" | "value" | "subtitle" | "progress" | "className"
> {
  totalLabel: string;
  progressPercentLabel: string;
  variant?: Extract<IndicatorVariant, "warning" | "danger">;
}

/** On-track summary (value + “of N total” + bar + % label). */
export const OnTrackSummaryCard: React.FC<OnTrackSummaryCardProps> = ({
  title,
  value,
  totalLabel,
  progress,
  progressPercentLabel,
  variant = "warning",
  className,
}) => (
  <IndicatorCard
    title={title}
    value={value}
    subtitle={totalLabel}
    variant={variant}
    progress={progress}
    progressPercentLabel={progressPercentLabel}
    className={className}
  />
);
