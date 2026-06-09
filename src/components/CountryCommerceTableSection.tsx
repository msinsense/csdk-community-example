import { cn } from "../utils/tailwind.helper";
import { ReportDataTable, type ReportTableColumn } from "./ReportDataTable";
import { SectionHeading } from "./SectionHeading";
import { TablePagination, type TablePaginationProps } from "./TablePagination";

export interface CountryCommerceTableSectionProps<T> {
  sectionTitle?: string;
  sectionSubtitle?: string;
  columns: ReportTableColumn<T>[];
  data: T[];
  getRowKey: (row: T, index: number) => string;
  pagination: TablePaginationProps;
  className?: string;
}

export function CountryCommerceTableSection<T>({
  sectionTitle = "COUNTRY — COMMERCE DETAIL",
  sectionSubtitle = "Country dimension with Commerce measures",
  columns,
  data,
  getRowKey,
  pagination,
  className,
}: CountryCommerceTableSectionProps<T>) {
  return (
    <section className={cn(className)}>
      <SectionHeading title={sectionTitle} subtitle={sectionSubtitle} />
      <ReportDataTable columns={columns} data={data} getRowKey={getRowKey} />
      <TablePagination {...pagination} />
    </section>
  );
}
