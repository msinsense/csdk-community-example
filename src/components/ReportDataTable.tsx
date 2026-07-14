import type React from "react"
import { useRef, useState } from "react"
import { cn } from "../utils/tailwind.helper"
import { useHighContrast } from "../hooks/useHighContrast"

export type ReportTableAlign = "left" | "center" | "right"

export interface ReportTableColumn<T> {
  id: string
  header: string
  align?: ReportTableAlign
  headerClassName?: string
  cellClassName?: string
  render: (row: T, rowIndex: number) => React.ReactNode
}

export interface ReportDataTableProps<T> {
  columns: ReportTableColumn<T>[]
  data: T[]
  getRowKey: (row: T, index: number) => string
  /** Accessible name for the table and its horizontally-scrollable region. */
  ariaLabel?: string
  className?: string
  tableClassName?: string
}

const alignClass: Record<ReportTableAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
}

export function ReportDataTable<T>({
  columns,
  data,
  getRowKey,
  ariaLabel,
  className,
  tableClassName,
}: ReportDataTableProps<T>) {
  const { enabled: highContrast } = useHighContrast()
  const [focusedRow, setFocusedRow] = useState(0)
  const rowRefs = useRef<(HTMLTableRowElement | null)[]>([])
  const activeRow = data.length === 0 ? 0 : Math.min(focusedRow, data.length - 1)

  function focusRow(index: number) {
    const clamped = Math.min(Math.max(index, 0), data.length - 1)
    setFocusedRow(clamped)
    rowRefs.current[clamped]?.focus()
  }

  function handleRowKeyDown(e: React.KeyboardEvent<HTMLTableRowElement>, index: number) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault()
        focusRow(index + 1)
        break
      case "ArrowUp":
        e.preventDefault()
        focusRow(index - 1)
        break
      case "Home":
        e.preventDefault()
        focusRow(0)
        break
      case "End":
        e.preventDefault()
        focusRow(data.length - 1)
        break
    }
  }

  return (
    <div
      className={cn(
        "overflow-hidden border bg-white shadow-sm",
        highContrast ? "border-black" : "border-slate-200",
        className,
      )}
    >
      <div
        tabIndex={data.length === 0 ? 0 : undefined}
        role="region"
        aria-label={ariaLabel ? `${ariaLabel}, scrollable` : "Data table, scrollable"}
        className={cn(
          "overflow-x-auto outline-none transition focus-visible:ring-2 focus-visible:ring-inset",
          highContrast ? "focus-visible:ring-black" : "focus-visible:ring-[#1DE4EB]",
        )}
      >
        <table
          role="grid"
          aria-label={ariaLabel}
          aria-rowcount={data.length}
          className={cn("w-full min-w-[960px] border-collapse", tableClassName)}
        >
          <thead>
            <tr role="row" className={highContrast ? "bg-black" : "bg-[#131F29]"}>
              {columns.map((col) => (
                <th
                  key={col.id}
                  scope="col"
                  className={cn(
                    "font-poppins px-3 py-3 text-[10px] font-semibold tracking-widest uppercase",
                    highContrast ? "text-white" : "text-[#94F5F0]",
                    alignClass[col.align ?? "left"],
                    col.headerClassName,
                  )}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr
                key={getRowKey(row, rowIndex)}
                ref={(el) => {
                  rowRefs.current[rowIndex] = el
                }}
                role="row"
                aria-rowindex={rowIndex + 2}
                tabIndex={rowIndex === activeRow ? 0 : -1}
                onKeyDown={(e) => handleRowKeyDown(e, rowIndex)}
                onFocus={() => setFocusedRow(rowIndex)}
                className={cn(
                  "border-b text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-inset",
                  highContrast
                    ? "border-black text-black focus-visible:ring-black"
                    : "border-slate-100 text-slate-800 focus-visible:ring-[#1DE4EB]",
                  rowIndex % 2 === 0
                    ? "bg-white"
                    : highContrast
                      ? "bg-slate-100"
                      : "bg-slate-50/80",
                )}
              >
                {columns.map((col) => (
                  <td
                    key={col.id}
                    role="gridcell"
                    className={cn(
                      "px-3 py-2.5",
                      alignClass[col.align ?? "left"],
                      col.cellClassName,
                    )}
                  >
                    {col.render(row, rowIndex)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
