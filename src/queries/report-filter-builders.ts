import { filterFactory } from "@sisense/sdk-data";
import type { Filter } from "@sisense/sdk-data";
import { Commerce } from "../data-models/sample-ecommerce";
import type { EcommerceReportOptions } from "../types/ecommerce-report-options";

export function buildReportFilters(options: EcommerceReportOptions): Filter[] {
  const filters: Filter[] = [];

  if (options.period === "thisYear") {
    filters.push(filterFactory.thisYear(Commerce.Date));
  } else if (options.period === "last12Months") {
    filters.push(filterFactory.dateRelative(Commerce.Date.Months, -11, 12));
  }

  if (options.condition !== "all") {
    filters.push(
      filterFactory.members(Commerce.Condition, [options.condition]),
    );
  }

  if (options.gender !== "all") {
    filters.push(filterFactory.members(Commerce.Gender, [options.gender]));
  }

  return filters;
}
