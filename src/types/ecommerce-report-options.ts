export type ReportPeriod = "all" | "thisYear" | "last12Months";

export type ProductCondition = "all" | "New" | "Used" | "Refurbished";

export type CommerceGender = "all" | "Male" | "Female";

export type TopPerformersCount = 3 | 5 | 10;

export interface EcommerceReportOptions {
  period: ReportPeriod;
  condition: ProductCondition;
  gender: CommerceGender;
  topPerformersCount: TopPerformersCount;
}

export const DEFAULT_ECOMMERCE_REPORT_OPTIONS: EcommerceReportOptions = {
  period: "all",
  condition: "all",
  gender: "all",
  topPerformersCount: 3,
};

export const PERIOD_LABELS: Record<ReportPeriod, string> = {
  all: "All time",
  thisYear: "This year",
  last12Months: "Last 12 months",
};
