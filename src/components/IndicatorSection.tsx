import type React from "react";
import { cn } from "../utils/tailwind.helper";
import { IndicatorCard, type IndicatorCardProps } from "./IndicatorCard";
import { SectionHeading } from "./SectionHeading";

export interface IndicatorSectionProps {
  title: string;
  subtitle?: string;
  indicators: IndicatorCardProps[];
  /** Tailwind grid classes for the card layout */
  gridClassName?: string;
  className?: string;
}

export const IndicatorSection: React.FC<IndicatorSectionProps> = ({
  title,
  subtitle,
  indicators,
  gridClassName = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
  className,
}) => (
  <section className={cn(className)}>
    <SectionHeading title={title} subtitle={subtitle} />
    <div className={gridClassName}>
      {indicators.map((indicator) => (
        <IndicatorCard key={indicator.title} {...indicator} />
      ))}
    </div>
  </section>
);
