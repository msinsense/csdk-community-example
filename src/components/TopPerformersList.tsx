import type React from "react"
import { cn } from "../utils/tailwind.helper"
import { useHighContrast } from "../hooks/useHighContrast"
import { TopPerformerItem, type TopPerformerItemProps } from "./TopPerformerItem"

export interface TopPerformersListProps {
  title: string
  items: TopPerformerItemProps[]
  className?: string
}

export const TopPerformersList: React.FC<TopPerformersListProps> = ({
  title,
  items,
  className,
}) => {
  const { enabled: highContrast } = useHighContrast()

  return (
    <div
      className={cn(
        "border bg-white p-4 shadow-sm",
        highContrast ? "border-black" : "border-slate-100",
        className,
      )}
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
  )
}
