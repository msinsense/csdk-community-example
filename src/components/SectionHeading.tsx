import type React from "react";
import { cn } from "../utils/tailwind.helper";

export interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  className,
}) => {
  return (
    <div className={cn("mb-4", className)}>
      <h2 className="font-poppins border-l-2 border-[#1DE4EB] pl-3 text-xs font-semibold tracking-widest text-[#131F29] uppercase">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-1 pl-3 text-xs text-[#131F29]/50">{subtitle}</p>
      )}
    </div>
  );
};
