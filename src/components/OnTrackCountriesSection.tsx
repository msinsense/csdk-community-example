import type React from "react";
import { cn } from "../utils/tailwind.helper";
import {
  OnTrackSummaryCard,
  type OnTrackSummaryCardProps,
} from "./OnTrackSummaryCard";
import { SectionHeading } from "./SectionHeading";

export interface OnTrackCountriesSectionProps {
  sectionTitle?: string;
  cards: OnTrackSummaryCardProps[];
  className?: string;
}

export const OnTrackCountriesSection: React.FC<
  OnTrackCountriesSectionProps
> = ({ sectionTitle = "COUNTRY ON-TRACK STATUS", cards, className }) => (
  <section className={cn(className)}>
    <SectionHeading title={sectionTitle} />
    <div className="grid gap-4 sm:grid-cols-2">
      {cards.map((card) => (
        <OnTrackSummaryCard key={card.title} {...card} />
      ))}
    </div>
  </section>
);
