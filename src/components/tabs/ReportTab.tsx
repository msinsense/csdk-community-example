import { useMemo, useState } from "react";
import {
  DEFAULT_ECOMMERCE_REPORT_OPTIONS,
  PERIOD_LABELS,
  type EcommerceReportOptions,
} from "../../types/ecommerce-report-options";
import { createCountryCommerceColumns } from "../ecommerce-report/countryCommerceColumns";
import { useEcommerceReportData } from "../../hooks/useEcommerceReportData";
import { ReportControls } from "../ReportControls";
import { IndicatorSection } from "../IndicatorSection";
import { TopPerformersSection } from "../TopPerformersSection";
import { OnTrackCountriesSection } from "../OnTrackCountriesSection";
import { CountryCommerceTableSection } from "../CountryCommerceTableSection";

export function ReportTab() {
  const [tablePage, setTablePage] = useState(1);
  const [reportOptions, setReportOptions] = useState<EcommerceReportOptions>(
    DEFAULT_ECOMMERCE_REPORT_OPTIONS,
  );
  const countryColumns = useMemo(() => createCountryCommerceColumns(), []);

  function handleOptionsChange(next: EcommerceReportOptions) {
    setTablePage(1);
    setReportOptions(next);
  }

  const {
    commerceTotalsIndicators,
    commerceAveragesIndicators,
    growthIndicators,
    topPerformersLists,
    onTrackCards,
    paginatedCountries,
    tableTotalItems,
    tablePageSize,
    isLoading,
  } = useEcommerceReportData(tablePage, reportOptions);

  const filterDescription = [
    "Compose SDK · filters applied in React",
    reportOptions.condition !== "all" && reportOptions.condition,
    reportOptions.gender !== "all" && reportOptions.gender,
  ]
    .filter(Boolean)
    .join(" · ");

  const topSectionTitle = `TOP PERFORMERS — BY QUANTITY (TOP ${reportOptions.topPerformersCount})`;

  return (
    <main className="mx-auto max-w-[1400px] space-y-10 px-4 py-8 sm:px-6">
      <div className="border border-[#1DE4EB]/30 bg-white px-4 py-2.5 font-poppins text-xs font-medium text-[#131F29]/50">
        {filterDescription} · {PERIOD_LABELS[reportOptions.period]}
      </div>

      <ReportControls
        options={reportOptions}
        onChange={handleOptionsChange}
        isLoading={isLoading}
      />

      <IndicatorSection
        title="COMMERCE TOTALS — OVERVIEW"
        indicators={commerceTotalsIndicators}
      />

      <IndicatorSection
        title="COMMERCE AVERAGES — OVERVIEW"
        indicators={commerceAveragesIndicators}
      />

      <IndicatorSection
        title="GROWTH & EFFICIENCY — OVERVIEW"
        indicators={growthIndicators}
        gridClassName="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      />

      <TopPerformersSection
        sectionTitle={topSectionTitle}
        lists={topPerformersLists}
      />

      <OnTrackCountriesSection cards={onTrackCards} />

      <CountryCommerceTableSection
        columns={countryColumns}
        data={paginatedCountries}
        getRowKey={(row) => row.country}
        pagination={{
          page: tablePage,
          pageSize: tablePageSize,
          totalItems: tableTotalItems,
          onPageChange: setTablePage,
        }}
      />
    </main>
  );
}
