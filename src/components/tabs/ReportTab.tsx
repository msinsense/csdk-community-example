import { useMemo, useState } from "react"
import { ColumnChart, Widget, useCustomWidgets } from "@sisense/sdk-ui"
import { filterFactory, measureFactory } from "@sisense/sdk-data"
import { cn } from "../../utils/tailwind.helper"
import { useHighContrast } from "../../hooks/useHighContrast"
import {
  DEFAULT_ECOMMERCE_REPORT_OPTIONS,
  PERIOD_LABELS,
  type EcommerceReportOptions,
} from "../../types/ecommerce-report-options"
import { createCountryCommerceColumns } from "../ecommerce-report/countryCommerceColumns"
import { useEcommerceReportData } from "../../hooks/useEcommerceReportData"
import { ReportControls } from "../ReportControls"
import { IndicatorSection } from "../IndicatorSection"
import { SectionHeading } from "../SectionHeading"
import { OnTrackCountriesSection } from "../OnTrackCountriesSection"
import { CountryCommerceTableSection } from "../CountryCommerceTableSection"
import { CustomTopPerformersWidget } from "../CustomTopPerformersWidget"
import * as DM from "../../data-models/sample-ecommerce"
import { buildReportFilters } from "../../queries/report-filter-builders"

export function ReportTab() {
  const { enabled: highContrast } = useHighContrast()
  const [tablePage, setTablePage] = useState(1)
  const [reportOptions, setReportOptions] = useState<EcommerceReportOptions>(
    DEFAULT_ECOMMERCE_REPORT_OPTIONS,
  )
  const countryColumns = useMemo(() => createCountryCommerceColumns(), [])

  function handleOptionsChange(next: EcommerceReportOptions) {
    setTablePage(1)
    setReportOptions(next)
  }

  const { registerCustomWidget } = useCustomWidgets()

  registerCustomWidget("topperformers", CustomTopPerformersWidget)

  const {
    commerceTotalsIndicators,
    commerceAveragesIndicators,
    growthIndicators,
    onTrackCards,
    paginatedCountries,
    tableTotalItems,
    tablePageSize,
    isLoading,
  } = useEcommerceReportData(tablePage, reportOptions)

  const filterDescription = [
    "Compose SDK · filters applied in React",
    reportOptions.condition !== "all" && reportOptions.condition,
    reportOptions.gender !== "all" && reportOptions.gender,
  ]
    .filter(Boolean)
    .join(" · ")

  const topSectionTitle = `TOP PERFORMERS: BY QUANTITY (TOP ${reportOptions.topPerformersCount})`

  const topPerformersDimensions = [
    { dim: DM.Country.Country },
    { dim: DM.Brand.Brand },
    { dim: DM.Category.Category },
  ] as const

  return (
    <main className="mx-auto max-w-[1400px] space-y-10 px-4 py-8 sm:px-6">
      <div
        className={cn(
          "border bg-white px-4 py-2.5 font-poppins text-xs font-medium",
          highContrast ? "border-black text-black" : "border-[#1DE4EB]/30 text-[#131F29]/50",
        )}
      >
        {filterDescription} · {PERIOD_LABELS[reportOptions.period]}
      </div>

      <ReportControls
        options={reportOptions}
        onChange={handleOptionsChange}
        isLoading={isLoading}
      />

      <IndicatorSection title="COMMERCE TOTALS: OVERVIEW" indicators={commerceTotalsIndicators} />

      <IndicatorSection
        title="COMMERCE AVERAGES: OVERVIEW"
        indicators={commerceAveragesIndicators}
      />

      <IndicatorSection
        title="GROWTH & EFFICIENCY: OVERVIEW"
        indicators={growthIndicators}
        gridClassName="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      />

      <section aria-labelledby="top-performers-heading">
        <SectionHeading
          id="top-performers-heading"
          title={topSectionTitle}
          subtitle="Each panel is an independent Compose SDK Custom Widget instance"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {topPerformersDimensions.map(({ dim }) => {
            const qty = measureFactory.sum(DM.Commerce.Quantity, "Quantity")
            return (
              <div
                key={dim.name}
                tabIndex={0}
                role="group"
                aria-label={`Top ${reportOptions.topPerformersCount} ${dim.name.toLowerCase()} by quantity, with revenue`}
                className={cn(
                  "rounded-none outline-none transition focus-visible:ring-2 focus-visible:ring-offset-2",
                  highContrast ? "focus-visible:ring-black" : "focus-visible:ring-[#1DE4EB]",
                )}
              >
                <Widget
                  widgetType="custom"
                  id={`top-performers-${dim.name.toLowerCase()}`}
                  title={dim.name}
                  dataSource={DM.DataSource}
                  customWidgetType="topperformers"
                  filters={[
                    ...buildReportFilters(reportOptions),
                    filterFactory.topRanking(dim, qty, reportOptions.topPerformersCount),
                  ]}
                  dataOptions={{
                    dimensions: [{ column: dim }],
                    value: [
                      { column: qty, name: "Quantity" },
                      {
                        column: measureFactory.sum(DM.Commerce.Revenue, "Revenue"),
                        name: "Revenue",
                      },
                    ],
                  }}
                  styleOptions={{
                    height: 280,
                    header: { hidden: true },
                    cornerRadius: "None",
                    shadow: "None",
                    spaceAround: "None",
                    topCount: reportOptions.topPerformersCount,
                    backgroundColor: "None",
                  }}
                />
              </div>
            )
          })}
        </div>
      </section>

      <OnTrackCountriesSection cards={onTrackCards} />

      <section aria-labelledby="revenue-by-country-heading">
        <SectionHeading
          id="revenue-by-country-heading"
          title="COUNTRY: REVENUE BY COUNTRY"
          subtitle="ColumnChart component · used to verify accessibilityConfig"
        />
        <div
          tabIndex={0}
          role="group"
          aria-label="Bar chart showing total revenue for each country, filtered by the current report options"
          className={cn(
            "border bg-white p-4 shadow-sm outline-none transition focus-visible:ring-2 focus-visible:ring-offset-2",
            highContrast
              ? "border-black focus-visible:ring-black"
              : "border-slate-200 focus-visible:ring-[#1DE4EB]",
          )}
        >
          <ColumnChart
            dataSet={DM.DataSource}
            dataOptions={{
              category: [DM.Country.Country],
              value: [measureFactory.sum(DM.Commerce.Revenue, "Revenue")],
              breakBy: [],
            }}
            filters={buildReportFilters(reportOptions)}
            styleOptions={{
              height: 360,
              xAxis: { title: { enabled: true, text: "Country" } },
              yAxis: { title: { enabled: true, text: "Revenue" } },
            }}
            onBeforeRender={(highchartsOptions) => {
              highchartsOptions.title = { text: "Revenue by country" }
              highchartsOptions.accessibility = {
                ...highchartsOptions.accessibility,
                description:
                  "Bar chart showing total revenue for each country, filtered by the current report options.",
                point: {
                  ...highchartsOptions.accessibility?.point,
                  descriptionFormatter: (point) => `${point.category}: revenue of ${point.y}`,
                },
              }
              return highchartsOptions
            }}
          />
        </div>
      </section>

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
  )
}
