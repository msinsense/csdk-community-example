import type React from "react"
import { cn } from "../utils/tailwind.helper"
import { useHighContrast } from "../hooks/useHighContrast"

export interface SectionHeadingProps {
  title: string
  subtitle?: string
  /** Set to link a landmark `<section aria-labelledby>` to this heading. */
  id?: string
  className?: string
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  id,
  className,
}) => {
  const { enabled: highContrast } = useHighContrast()

  return (
    <div className={cn("mb-4", className)}>
      <h2
        id={id}
        className={cn(
          "font-poppins border-l-2 pl-3 text-xs font-semibold tracking-widest text-[#131F29] uppercase",
          highContrast ? "border-black" : "border-[#1DE4EB]",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-1 pl-3 text-xs", highContrast ? "text-black" : "text-[#131F29]/50")}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
