import { cn } from "../utils/tailwind.helper"
import { slugify } from "../utils/a11y"
import { ReportDataTable, type ReportTableColumn } from "./ReportDataTable"
import { SectionHeading } from "./SectionHeading"
import { TablePagination, type TablePaginationProps } from "./TablePagination"

export interface CountryCommerceTableSectionProps<T> {
  sectionTitle?: string
  sectionSubtitle?: string
  columns: ReportTableColumn<T>[]
  data: T[]
  getRowKey: (row: T, index: number) => string
  pagination: TablePaginationProps
  className?: string
}

export function CountryCommerceTableSection<T>({
  sectionTitle = "COUNTRY: COMMERCE DETAIL",
  sectionSubtitle = "Country dimension with Commerce measures",
  columns,
  data,
  getRowKey,
  pagination,
  className,
}: CountryCommerceTableSectionProps<T>) {
  const headingId = `${slugify(sectionTitle)}-heading`

  return (
    <section aria-labelledby={headingId} className={cn(className)}>
      <SectionHeading id={headingId} title={sectionTitle} subtitle={sectionSubtitle} />
      <ReportDataTable
        columns={columns}
        data={data}
        getRowKey={getRowKey}
        ariaLabel={`${sectionTitle}: ${sectionSubtitle}`}
      />
      <TablePagination {...pagination} />
    </section>
  )
}
