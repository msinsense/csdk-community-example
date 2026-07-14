import type React from "react"
import { cn } from "../utils/tailwind.helper"
import { useHighContrast } from "../hooks/useHighContrast"

export interface TablePaginationProps {
  page: number
  pageSize: number
  totalItems: number
  onPageChange?: (page: number) => void
  className?: string
}

export const TablePagination: React.FC<TablePaginationProps> = ({
  page,
  pageSize,
  totalItems,
  onPageChange,
  className,
}) => {
  const { enabled: highContrast } = useHighContrast()
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, totalItems)
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const canPrev = page > 1
  const canNext = page < totalPages

  return (
    <div
      className={cn(
        "flex flex-col gap-3 border-t bg-white px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between",
        highContrast ? "border-black text-black" : "border-slate-200 text-slate-600",
        className,
      )}
    >
      <p>
        {start}-{end} of {totalItems} Results
      </p>
      <nav aria-label="Table pagination" className="flex items-center gap-1">
        <PaginationButton
          label="Previous page"
          disabled={!canPrev}
          highContrast={highContrast}
          onClick={() => onPageChange?.(page - 1)}
        >
          ‹
        </PaginationButton>
        <span
          aria-current="page"
          aria-label={`Page ${page} of ${totalPages}`}
          className={cn(
            "flex size-8 items-center justify-center text-sm font-medium text-white",
            highContrast ? "bg-black" : "bg-[#131F29]",
          )}
        >
          {page}
        </span>
        <PaginationButton
          label="Next page"
          disabled={!canNext}
          highContrast={highContrast}
          onClick={() => onPageChange?.(page + 1)}
        >
          ›
        </PaginationButton>
      </nav>
    </div>
  )
}

function PaginationButton({
  children,
  label,
  disabled,
  highContrast,
  onClick,
}: {
  children: React.ReactNode
  label: string
  disabled: boolean
  highContrast: boolean
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex size-8 items-center justify-center border transition-colors",
        highContrast ? "border-black text-black" : "border-slate-200 text-slate-600",
        disabled
          ? "cursor-not-allowed opacity-40"
          : highContrast
            ? "hover:bg-black hover:text-white"
            : "hover:bg-slate-50",
      )}
    >
      {children}
    </button>
  )
}
