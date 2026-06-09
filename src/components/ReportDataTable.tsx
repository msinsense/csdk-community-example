import type React from "react";
import { cn } from "../utils/tailwind.helper";

export type ReportTableAlign = "left" | "center" | "right";

export interface ReportTableColumn<T> {
  id: string;
  header: string;
  align?: ReportTableAlign;
  headerClassName?: string;
  cellClassName?: string;
  render: (row: T, rowIndex: number) => React.ReactNode;
}

export interface ReportDataTableProps<T> {
  columns: ReportTableColumn<T>[];
  data: T[];
  getRowKey: (row: T, index: number) => string;
  className?: string;
  tableClassName?: string;
}

const alignClass: Record<ReportTableAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export function ReportDataTable<T>({
  columns,
  data,
  getRowKey,
  className,
  tableClassName,
}: ReportDataTableProps<T>) {
  return (
    <div
      className={cn(
        "overflow-hidden border border-slate-200 bg-white shadow-sm",
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table
          className={cn("w-full min-w-[960px] border-collapse", tableClassName)}
        >
          <thead>
            <tr className="bg-[#131F29]">
              {columns.map((col) => (
                <th
                  key={col.id}
                  scope="col"
                  className={cn(
                    "font-poppins px-3 py-3 text-[10px] font-semibold tracking-widest text-[#94F5F0] uppercase",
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
                className={cn(
                  "border-b border-slate-100 text-sm text-slate-800",
                  rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50/80",
                )}
              >
                {columns.map((col) => (
                  <td
                    key={col.id}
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
  );
}
