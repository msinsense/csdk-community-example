import type React from "react";
import { cn } from "../utils/tailwind.helper";

export interface TablePaginationProps {
  page: number;
  pageSize: number;
  totalItems: number;
  onPageChange?: (page: number) => void;
  className?: string;
}

export const TablePagination: React.FC<TablePaginationProps> = ({
  page,
  pageSize,
  totalItems,
  onPageChange,
  className,
}) => {
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const canPrev = page > 1;
  const canNext = page < totalPages;

  return (
    <div
      className={cn(
        "flex flex-col gap-3 border-t border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <p>
        {start}-{end} of {totalItems} Results
      </p>
      <div className="flex items-center gap-1">
        <PaginationButton
          label="Previous page"
          disabled={!canPrev}
          onClick={() => onPageChange?.(page - 1)}
        >
          ‹
        </PaginationButton>
        <span className="flex size-8 items-center justify-center bg-[#131F29] text-sm font-medium text-white">
          {page}
        </span>
        <PaginationButton
          label="Next page"
          disabled={!canNext}
          onClick={() => onPageChange?.(page + 1)}
        >
          ›
        </PaginationButton>
      </div>
    </div>
  );
};

function PaginationButton({
  children,
  label,
  disabled,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  disabled: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex size-8 items-center justify-center border border-slate-200 text-slate-600 transition-colors",
        disabled ? "cursor-not-allowed opacity-40" : "hover:bg-slate-50",
      )}
    >
      {children}
    </button>
  );
}
