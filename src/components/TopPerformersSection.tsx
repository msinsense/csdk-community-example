import type React from "react";
import { cn } from "../utils/tailwind.helper";
import { SectionHeading } from "./SectionHeading";
import {
  TopPerformersList,
  type TopPerformersListProps,
} from "./TopPerformersList";

export interface TopPerformersSectionProps {
  sectionTitle?: string;
  lists: TopPerformersListProps[];
  className?: string;
}

export const TopPerformersSection: React.FC<TopPerformersSectionProps> = ({
  sectionTitle = "TOP PERFORMERS — BY QUANTITY",
  lists,
  className,
}) => (
  <section className={cn(className)}>
    <SectionHeading title={sectionTitle} />
    <div className="grid gap-4 lg:grid-cols-3">
      {lists.map((list) => (
        <TopPerformersList key={list.title} {...list} />
      ))}
    </div>
  </section>
);
