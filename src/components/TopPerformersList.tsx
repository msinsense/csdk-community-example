import type React from "react";
import { cn } from "../utils/tailwind.helper";
import {
  TopPerformerItem,
  type TopPerformerItemProps,
} from "./TopPerformerItem";

export interface TopPerformersListProps {
  title: string;
  items: TopPerformerItemProps[];
  className?: string;
}

export const TopPerformersList: React.FC<TopPerformersListProps> = ({
  title,
  items,
  className,
}) => (
  <div
    className={cn("border border-slate-100 bg-white p-4 shadow-sm", className)}
  >
    <h3 className="font-poppins mb-3 text-xs font-semibold tracking-widest text-[#131F29] uppercase">
      {title}
    </h3>
    <div>
      {items.map((item) => (
        <TopPerformerItem key={item.rank} {...item} />
      ))}
    </div>
  </div>
);
