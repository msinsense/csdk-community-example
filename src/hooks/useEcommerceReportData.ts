import type { QueryResultData } from "@sisense/sdk-data";
import { useExecuteQuery } from "@sisense/sdk-ui";
import { useMemo } from "react";
import type {
  IndicatorCardProps,
  IndicatorTrend,
} from "../components/IndicatorCard";
import type { CountryCommerceRow } from "../components/ecommerce-report/types";
import type { TopPerformersListProps } from "../components/TopPerformersList";
import {
  TABLE_PAGE_SIZE,
  createCountriesOnTrackQuery,
  createCountriesTableQuery,
  createSummaryQuery,
  createTopBrandsQuery,
  createTopCategoriesQuery,
  createTopCountriesQuery,
} from "../queries/ecommerce-report-queries";
import type { EcommerceReportOptions } from "../types/ecommerce-report-options";
import {
  formatInteger,
  formatPercent,
  getBooleanFromFlag,
  getDimensionText,
  getMeasureByColumnName,
  getMeasureNumberByName,
} from "../utils/query-result";

function trendFromGrowth(
  growth: number | undefined,
): IndicatorTrend | undefined {
  if (growth === undefined) return undefined;
  if (Math.abs(growth) < 0.5) {
    return { kind: "neutral", label: "- No change" };
  }
  const sign = growth >= 0 ? "+" : "";
  return {
    kind: growth >= 0 ? "up" : "down",
    label: `${sign}${growth.toFixed(1)}% vs last month`,
  };
}

function loadingCard(title: string): IndicatorCardProps {
  return { title, value: "…", className: "animate-pulse" };
}

function clampPercent(value: number | undefined): number | undefined {
  if (value === undefined) return undefined;
  return Math.min(100, Math.max(0, Math.round(value)));
}

function mapCountryRows(
  data: QueryResultData | undefined,
): CountryCommerceRow[] {
  if (!data?.rows?.length) return [];

  return data.rows.map((row) => ({
    country: getDimensionText(data, row, "Country") ?? "Unknown",
    totalQuantity: Math.round(
      getMeasureByColumnName(data, row, "Quantity") ?? 0,
    ),
    revenueSharePercent: Math.round(
      getMeasureByColumnName(data, row, "Revenue Share") ?? 0,
    ),
    visitCount: Math.round(getMeasureByColumnName(data, row, "Visits") ?? 0),
    avgQuantity: Math.round(
      getMeasureByColumnName(data, row, "Avg Quantity") ?? 0,
    ),
    avgRevenue: Math.round(
      getMeasureByColumnName(data, row, "Avg Revenue") ?? 0,
    ),
    quantityAboveMedian: getBooleanFromFlag(data, row, "Above Median Quantity"),
    revenueAboveMedian: getBooleanFromFlag(data, row, "Above Median Revenue"),
    visitsAboveMedian: getBooleanFromFlag(data, row, "Above Median Visits"),
    revenueThousands: Math.round(
      getMeasureByColumnName(data, row, "Revenue (K)") ?? 0,
    ),
  }));
}

function sumOnTrackFlags(
  data: QueryResultData | undefined,
  flagColumnName: string,
  totalCountries: number,
): { count: number; percent: number } {
  if (!data?.rows?.length) return { count: 0, percent: 0 };

  const count = data.rows.reduce((sum, row) => {
    const flag = getMeasureByColumnName(data, row, flagColumnName) ?? 0;
    return sum + (flag >= 0.5 ? 1 : 0);
  }, 0);

  const denominator = totalCountries > 0 ? totalCountries : data.rows.length;

  return {
    count,
    percent: Math.round((count / denominator) * 100),
  };
}

function topListFromQuery(
  data: QueryResultData | undefined,
  listTitle: string,
  dimensionName: string,
): TopPerformersListProps {
  if (!data?.rows?.length) {
    return { title: listTitle, items: [] };
  }

  const maxQty = getMeasureByColumnName(data, data.rows[0], "Quantity") ?? 1;

  return {
    title: listTitle,
    items: data.rows.map((row, index) => {
      const qty = getMeasureByColumnName(data, row, "Quantity") ?? 0;
      const rev = getMeasureByColumnName(data, row, "Revenue") ?? 0;
      const sharePercent = Math.min(
        100,
        Math.round((qty / Math.max(maxQty, 1)) * 100),
      );
      const name = getDimensionText(data, row, dimensionName) ?? "—";

      return {
        rank: index + 1,
        name,
        subtitle: `Revenue ${formatInteger(rev)}`,
        value: formatInteger(qty),
        metricLabel: `${sharePercent}% of top qty`,
        metricPercent: sharePercent,
        metricVariant:
          sharePercent >= 85
            ? "success"
            : sharePercent >= 70
              ? "warning"
              : "danger",
      };
    }),
  };
}

export function useEcommerceReportData(
  tablePage: number,
  options: EcommerceReportOptions,
) {
  const summaryQuery = useMemo(() => createSummaryQuery(options), [options]);
  const countriesTableQuery = useMemo(
    () => createCountriesTableQuery(tablePage, options),
    [tablePage, options],
  );
  const countriesOnTrackQuery = useMemo(
    () => createCountriesOnTrackQuery(options),
    [options],
  );
  const topCountriesQuery = useMemo(
    () => createTopCountriesQuery(options),
    [options],
  );
  const topBrandsQuery = useMemo(
    () => createTopBrandsQuery(options),
    [options],
  );
  const topCategoriesQuery = useMemo(
    () => createTopCategoriesQuery(options),
    [options],
  );

  const summary = useExecuteQuery(summaryQuery);
  const countriesTable = useExecuteQuery(countriesTableQuery);
  const countriesOnTrack = useExecuteQuery(countriesOnTrackQuery);
  const topCountries = useExecuteQuery(topCountriesQuery);
  const topBrands = useExecuteQuery(topBrandsQuery);
  const topCategories = useExecuteQuery(topCategoriesQuery);

  const paginatedCountries = useMemo(
    () => mapCountryRows(countriesTable.data),
    [countriesTable.data],
  );

  const totalCountries = getMeasureNumberByName(summary.data, "Countries") ?? 0;

  const totalQuantity = getMeasureNumberByName(summary.data, "Total Quantity");
  const totalRevenue = getMeasureNumberByName(summary.data, "Total Revenue");
  const totalVisits = getMeasureNumberByName(summary.data, "Visits");
  const avgQuantity = getMeasureNumberByName(summary.data, "Avg Quantity");
  const avgRevenue = getMeasureNumberByName(summary.data, "Avg Revenue");
  const quantityGrowth = getMeasureNumberByName(
    summary.data,
    "Quantity Growth",
  );
  const revenueGrowth = getMeasureNumberByName(summary.data, "Revenue Growth");
  const visitToQuantityPercent = clampPercent(
    getMeasureNumberByName(summary.data, "Visit to Quantity"),
  );
  const marginPercent = clampPercent(
    getMeasureNumberByName(summary.data, "Gross Margin"),
  );
  const revenuePerVisit = getMeasureNumberByName(
    summary.data,
    "Revenue per Visit",
  );
  const costToRevenuePercent = clampPercent(
    getMeasureNumberByName(summary.data, "Cost to Revenue"),
  );

  const quantityTrend = trendFromGrowth(quantityGrowth);
  const revenueTrend = trendFromGrowth(revenueGrowth);

  const onTrackByQuantity = useMemo(
    () =>
      sumOnTrackFlags(
        countriesOnTrack.data,
        "Above Median Quantity",
        totalCountries,
      ),
    [countriesOnTrack.data, totalCountries],
  );

  const onTrackByRevenue = useMemo(
    () =>
      sumOnTrackFlags(
        countriesOnTrack.data,
        "Above Median Revenue",
        totalCountries,
      ),
    [countriesOnTrack.data, totalCountries],
  );

  const commerceTotalsIndicators: IndicatorCardProps[] = useMemo(() => {
    if (summary.isLoading) {
      return [
        loadingCard("Total Quantity"),
        loadingCard("Total Revenue"),
        loadingCard("Total Visits"),
      ];
    }
    if (summary.isError) {
      const err = { kind: "unavailable" as const, label: "Query failed" };
      return [
        {
          title: "Total Quantity",
          value: "N/A",
          variant: "neutral",
          trend: err,
        },
        { title: "Total Revenue", value: "N/A", variant: "neutral" },
        { title: "Total Visits", value: "N/A", variant: "neutral" },
      ];
    }

    return [
      {
        title: "Total Quantity",
        value: formatInteger(totalQuantity ?? 0),
        variant: "success",
        progress: visitToQuantityPercent,
        trend: quantityTrend,
      },
      {
        title: "Total Revenue",
        value: formatInteger(totalRevenue ?? 0),
        variant: "success",
        progress: marginPercent,
        trend: revenueTrend,
      },
      {
        title: "Total Visits",
        value: formatInteger(totalVisits ?? 0),
        variant: "warning",
        progress: visitToQuantityPercent,
        trend: quantityTrend,
      },
    ];
  }, [
    summary.isLoading,
    summary.isError,
    totalQuantity,
    totalRevenue,
    totalVisits,
    visitToQuantityPercent,
    marginPercent,
    quantityTrend,
    revenueTrend,
  ]);

  const commerceAveragesIndicators: IndicatorCardProps[] = useMemo(() => {
    if (summary.isLoading) {
      return [
        loadingCard("Avg. Quantity"),
        loadingCard("Avg. Revenue"),
        loadingCard("Gross margin %"),
      ];
    }
    if (summary.isError) {
      return [
        { title: "Avg. Quantity", value: "N/A", variant: "neutral" },
        { title: "Avg. Revenue", value: "N/A", variant: "neutral" },
        { title: "Gross margin %", value: "N/A", variant: "neutral" },
      ];
    }

    return [
      {
        title: "Avg. Quantity",
        value: (avgQuantity ?? 0).toFixed(1),
        variant: "info",
        progress: visitToQuantityPercent,
        trend: quantityTrend,
      },
      {
        title: "Avg. Revenue",
        value: (avgRevenue ?? 0).toFixed(1),
        variant: "info",
        progress: marginPercent,
        trend: revenueTrend,
      },
      {
        title: "Gross margin %",
        value:
          marginPercent !== undefined ? formatPercent(marginPercent) : "N/A",
        variant:
          marginPercent !== undefined && marginPercent < 40
            ? "danger"
            : "warning",
        progress: marginPercent,
        trend: revenueTrend,
      },
    ];
  }, [
    summary.isLoading,
    summary.isError,
    avgQuantity,
    avgRevenue,
    marginPercent,
    visitToQuantityPercent,
    quantityTrend,
    revenueTrend,
  ]);

  const growthIndicators: IndicatorCardProps[] = useMemo(() => {
    if (summary.isLoading) {
      return [
        loadingCard("Quantity growth (MoM)"),
        loadingCard("Revenue growth (MoM)"),
        loadingCard("Revenue per visit"),
        loadingCard("Cost to revenue ratio"),
      ];
    }

    return [
      {
        title: "Quantity growth (MoM)",
        value:
          quantityGrowth !== undefined
            ? `${quantityGrowth >= 0 ? "+" : ""}${quantityGrowth.toFixed(1)}%`
            : "N/A",
        variant: (quantityGrowth ?? 0) < 0 ? "danger" : "warning",
        progress:
          quantityGrowth !== undefined
            ? Math.min(100, Math.abs(quantityGrowth))
            : undefined,
        trend: quantityTrend,
      },
      {
        title: "Revenue growth (MoM)",
        value:
          revenueGrowth !== undefined
            ? `${revenueGrowth >= 0 ? "+" : ""}${revenueGrowth.toFixed(1)}%`
            : "N/A",
        variant: (revenueGrowth ?? 0) < 0 ? "danger" : "warning",
        progress:
          revenueGrowth !== undefined
            ? Math.min(100, Math.abs(revenueGrowth))
            : undefined,
        trend: revenueTrend,
      },
      {
        title: "Revenue per visit",
        value:
          revenuePerVisit !== undefined
            ? formatInteger(revenuePerVisit)
            : "N/A",
        variant: "warning",
        trend: revenueTrend,
      },
      {
        title: "Cost to revenue ratio",
        value:
          costToRevenuePercent !== undefined
            ? formatPercent(costToRevenuePercent)
            : "N/A",
        variant:
          costToRevenuePercent !== undefined && costToRevenuePercent > 60
            ? "danger"
            : "warning",
        progress: costToRevenuePercent,
        trend: revenueTrend,
      },
    ];
  }, [
    summary.isLoading,
    quantityGrowth,
    revenueGrowth,
    revenuePerVisit,
    costToRevenuePercent,
    quantityTrend,
    revenueTrend,
  ]);

  const topPerformersLists: TopPerformersListProps[] = useMemo(() => {
    if (
      topCountries.isLoading ||
      topBrands.isLoading ||
      topCategories.isLoading
    ) {
      return [
        { title: "Country", items: [] },
        { title: "Brand", items: [] },
        { title: "Category", items: [] },
      ];
    }

    return [
      topListFromQuery(topCountries.data, "Country", "Country"),
      topListFromQuery(topBrands.data, "Brand", "Brand"),
      topListFromQuery(topCategories.data, "Category", "Category"),
    ];
  }, [
    topCountries.isLoading,
    topBrands.isLoading,
    topCategories.isLoading,
    topCountries.data,
    topBrands.data,
    topCategories.data,
  ]);

  const onTrackCards = useMemo(() => {
    if (countriesOnTrack.isLoading) {
      return [
        {
          title: "Countries on-track (quantity)",
          value: "…",
          totalLabel: "",
          progress: 0,
          progressPercentLabel: "",
          variant: "warning" as const,
        },
        {
          title: "Countries on-track (revenue)",
          value: "…",
          totalLabel: "",
          progress: 0,
          progressPercentLabel: "",
          variant: "danger" as const,
        },
      ];
    }

    return [
      {
        title: "Countries on-track (quantity)",
        value: String(onTrackByQuantity.count),
        totalLabel: `of ${totalCountries} countries`,
        progress: onTrackByQuantity.percent,
        progressPercentLabel: formatPercent(onTrackByQuantity.percent),
        variant: "warning" as const,
      },
      {
        title: "Countries on-track (revenue)",
        value: String(onTrackByRevenue.count),
        totalLabel: `of ${totalCountries} countries`,
        progress: onTrackByRevenue.percent,
        progressPercentLabel: formatPercent(onTrackByRevenue.percent),
        variant: "danger" as const,
      },
    ];
  }, [
    countriesOnTrack.isLoading,
    totalCountries,
    onTrackByQuantity,
    onTrackByRevenue,
  ]);

  const isLoading =
    summary.isLoading ||
    countriesTable.isLoading ||
    countriesOnTrack.isLoading ||
    topCountries.isLoading ||
    topBrands.isLoading ||
    topCategories.isLoading;

  return {
    totalCountries,
    commerceTotalsIndicators,
    commerceAveragesIndicators,
    growthIndicators,
    topPerformersLists,
    onTrackCards,
    paginatedCountries,
    tableTotalItems: totalCountries,
    tablePageSize: TABLE_PAGE_SIZE,
    isLoading,
  };
}
