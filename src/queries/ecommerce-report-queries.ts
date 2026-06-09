import { filterFactory, measureFactory } from "@sisense/sdk-data";
import type { Attribute, Filter, Measure } from "@sisense/sdk-data";
import {
  Brand,
  Category,
  Commerce,
  Country,
  DataSource,
} from "../data-models/sample-ecommerce";
import type { EcommerceReportOptions } from "../types/ecommerce-report-options";
import { buildReportFilters } from "./report-filter-builders";

export const TABLE_PAGE_SIZE = 15;

const countryQuantity = () => measureFactory.sum(Commerce.Quantity, "Quantity");

const countryRevenue = () => measureFactory.sum(Commerce.Revenue, "Revenue");

const countryVisits = () =>
  measureFactory.countDistinct(Commerce.VisitID, "Visits");

function aboveMedianFlag(
  title: string,
  aggregatedMeasure: Measure,
): ReturnType<typeof measureFactory.customFormula> {
  return measureFactory.customFormula(
    title,
    "IF([value] >= MEDIAN([value]), 1, 0)",
    {
      value: aggregatedMeasure,
    },
  );
}

function summaryTotalsMeasures() {
  const totalQuantity = measureFactory.sum(Commerce.Quantity, "Total Quantity");
  const totalRevenue = measureFactory.sum(Commerce.Revenue, "Total Revenue");
  const totalCost = measureFactory.sum(Commerce.Cost, "Total Cost");
  const totalVisits = measureFactory.countDistinct(Commerce.VisitID, "Visits");

  return {
    totalQuantity,
    totalRevenue,
    totalCost,
    totalVisits,
    measures: [
      totalQuantity,
      totalRevenue,
      totalCost,
      totalVisits,
      measureFactory.countDistinct(Country.Country, "Countries"),
      measureFactory.avg(Commerce.Quantity, "Avg Quantity"),
      measureFactory.avg(Commerce.Revenue, "Avg Revenue"),
      measureFactory.growthPastMonth(
        measureFactory.sum(Commerce.Quantity),
        "Quantity Growth",
      ),
      measureFactory.growthPastMonth(
        measureFactory.sum(Commerce.Revenue),
        "Revenue Growth",
      ),
      measureFactory.multiply(
        measureFactory.divide(totalVisits, totalQuantity),
        100,
        "Visit to Quantity %",
      ),
      measureFactory.multiply(
        measureFactory.divide(
          measureFactory.subtract(totalRevenue, totalCost),
          totalRevenue,
        ),
        100,
        "Gross Margin %",
      ),
      measureFactory.divide(totalRevenue, totalVisits, "Revenue per Visit"),
      measureFactory.multiply(
        measureFactory.divide(totalCost, totalRevenue),
        100,
        "Cost to Revenue %",
      ),
    ],
  };
}

function countryTableMeasures() {
  const quantity = countryQuantity();
  const revenue = countryRevenue();
  const visits = countryVisits();

  return [
    quantity,
    revenue,
    visits,
    measureFactory.avg(Commerce.Quantity, "Avg Quantity"),
    measureFactory.avg(Commerce.Revenue, "Avg Revenue"),
    measureFactory.multiply(
      measureFactory.contribution(revenue),
      100,
      "Revenue Share %",
    ),
    measureFactory.divide(revenue, 1000, "Revenue (K)"),
    aboveMedianFlag("Above Median Quantity", quantity),
    aboveMedianFlag("Above Median Revenue", revenue),
    aboveMedianFlag("Above Median Visits", visits),
  ];
}

function withReportFilters(
  options: EcommerceReportOptions,
  filters: Filter[] = [],
) {
  return [...buildReportFilters(options), ...filters];
}

function topPerformersQuery(
  dimension: Attribute,
  options: EcommerceReportOptions,
) {
  const quantity = measureFactory.sum(Commerce.Quantity, "Quantity");
  const revenue = measureFactory.sum(Commerce.Revenue, "Revenue");
  const topCount = options.topPerformersCount;

  return {
    dataSource: DataSource,
    dimensions: [dimension],
    measures: [quantity, revenue],
    filters: withReportFilters(options, [
      filterFactory.topRanking(dimension, quantity, topCount),
    ]),
    count: topCount,
  };
}

export function createSummaryQuery(options: EcommerceReportOptions) {
  return {
    dataSource: DataSource,
    measures: summaryTotalsMeasures().measures,
    filters: withReportFilters(options),
  };
}

export function createCountriesTableQuery(
  tablePage: number,
  options: EcommerceReportOptions,
) {
  return {
    dataSource: DataSource,
    dimensions: [Country.Country],
    measures: countryTableMeasures(),
    filters: withReportFilters(options),
    count: TABLE_PAGE_SIZE,
    offset: (tablePage - 1) * TABLE_PAGE_SIZE,
  };
}

export function createCountriesOnTrackQuery(options: EcommerceReportOptions) {
  const quantity = countryQuantity();
  const revenue = countryRevenue();

  return {
    dataSource: DataSource,
    dimensions: [Country.Country],
    measures: [
      quantity,
      revenue,
      aboveMedianFlag("Above Median Quantity", quantity),
      aboveMedianFlag("Above Median Revenue", revenue),
    ],
    filters: withReportFilters(options),
  };
}

export function createTopCountriesQuery(options: EcommerceReportOptions) {
  return topPerformersQuery(Country.Country, options);
}

export function createTopBrandsQuery(options: EcommerceReportOptions) {
  return topPerformersQuery(Brand.Brand, options);
}

export function createTopCategoriesQuery(options: EcommerceReportOptions) {
  return topPerformersQuery(Category.Category, options);
}
