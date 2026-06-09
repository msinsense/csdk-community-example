import type { ReportTableColumn } from "../ReportDataTable";
import { PercentageValue, percentLevelFromValue } from "../PercentageValue";
import { StatusBadge } from "../StatusBadge";
import type { CountryCommerceRow } from "./types";

export function createCountryCommerceColumns(): ReportTableColumn<CountryCommerceRow>[] {
  return [
    {
      id: "country",
      header: "Country",
      align: "left",
      render: (row) => (
        <span className="font-medium text-slate-900">{row.country}</span>
      ),
    },
    {
      id: "quantity",
      header: "Total Quantity",
      align: "center",
      render: (row) => row.totalQuantity.toLocaleString(),
    },
    {
      id: "revenueShare",
      header: "Revenue Share",
      align: "center",
      render: (row) => (
        <PercentageValue
          value={`${row.revenueSharePercent}%`}
          level={percentLevelFromValue(row.revenueSharePercent)}
        />
      ),
    },
    {
      id: "visits",
      header: "Visits",
      align: "center",
      render: (row) => row.visitCount.toLocaleString(),
    },
    {
      id: "avgQuantity",
      header: "Avg. Quantity",
      align: "center",
      render: (row) => row.avgQuantity.toLocaleString(),
    },
    {
      id: "avgRevenue",
      header: "Avg. Revenue",
      align: "center",
      render: (row) => row.avgRevenue.toLocaleString(),
    },
    {
      id: "quantityGoal",
      header: "Quantity ≥ Median",
      align: "center",
      render: (row) => (
        <StatusBadge value={row.quantityAboveMedian ? "yes" : "no"} />
      ),
    },
    {
      id: "revenueGoal",
      header: "Revenue ≥ Median",
      align: "center",
      render: (row) => (
        <StatusBadge value={row.revenueAboveMedian ? "yes" : "no"} />
      ),
    },
    {
      id: "visitsGoal",
      header: "Visits ≥ Median",
      align: "center",
      render: (row) => (
        <StatusBadge value={row.visitsAboveMedian ? "yes" : "no"} />
      ),
    },
    {
      id: "revenueK",
      header: "Revenue (K)",
      align: "center",
      render: (row) => row.revenueThousands.toLocaleString(),
    },
  ];
}
