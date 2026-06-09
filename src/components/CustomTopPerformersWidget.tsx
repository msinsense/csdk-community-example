import type {
  CustomWidgetComponent,
  CustomWidgetComponentProps,
} from "@sisense/sdk-ui";
import { useEcommerceReportData } from "../hooks/useEcommerceReportData";
import { DEFAULT_ECOMMERCE_REPORT_OPTIONS } from "../types/ecommerce-report-options";
import { TopPerformersSection } from "./TopPerformersSection";

/**
 * Custom widget that replaces a Histogram plugin widget inside a Sisense dashboard.
 * Registered under the type name "histogramwidget" via useCustomWidgets.
 *
 * It fetches top performers data directly via CSDK and renders the Top Performers
 * component, demonstrating that any React UI can replace a dashboard widget.
 */
export const CustomTopPerformersWidget: CustomWidgetComponent<
  CustomWidgetComponentProps
> = () => {
  const { topPerformersLists, isLoading } = useEcommerceReportData(
    1,
    DEFAULT_ECOMMERCE_REPORT_OPTIONS,
  );

  const title = `TOP PERFORMERS — BY QUANTITY (TOP ${DEFAULT_ECOMMERCE_REPORT_OPTIONS.topPerformersCount})`;

  return (
    <div className="h-full w-full overflow-auto bg-[#F2F4F4] p-4">
      {isLoading && topPerformersLists.every((l) => l.items.length === 0) ? (
        <div className="flex h-full items-center justify-center text-sm text-slate-400">
          Loading…
        </div>
      ) : (
        <TopPerformersSection sectionTitle={title} lists={topPerformersLists} />
      )}
    </div>
  );
};
