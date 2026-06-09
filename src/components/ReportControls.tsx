import { cn } from "../utils/tailwind.helper";
import {
  DEFAULT_ECOMMERCE_REPORT_OPTIONS,
  PERIOD_LABELS,
  type CommerceGender,
  type EcommerceReportOptions,
  type ProductCondition,
  type ReportPeriod,
  type TopPerformersCount,
} from "../types/ecommerce-report-options";

export interface ReportControlsProps {
  options: EcommerceReportOptions;
  onChange: (options: EcommerceReportOptions) => void;
  isLoading?: boolean;
  className?: string;
}

function SelectField<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
  disabled,
}: {
  id: string;
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  disabled?: boolean;
}) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1">
      <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
        {label}
      </span>
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value as T)}
        className={cn(
          "border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm",
          "focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30",
          disabled && "cursor-wait opacity-60",
        )}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ReportControls({
  options,
  onChange,
  isLoading = false,
  className,
}: ReportControlsProps) {
  const patch = (partial: Partial<EcommerceReportOptions>) =>
    onChange({ ...options, ...partial });

  const isDefault =
    options.period === DEFAULT_ECOMMERCE_REPORT_OPTIONS.period &&
    options.condition === DEFAULT_ECOMMERCE_REPORT_OPTIONS.condition &&
    options.gender === DEFAULT_ECOMMERCE_REPORT_OPTIONS.gender &&
    options.topPerformersCount ===
      DEFAULT_ECOMMERCE_REPORT_OPTIONS.topPerformersCount;

  return (
    <section
      className={cn(
        "border border-slate-200 bg-white p-4 shadow-sm sm:p-5",
        className,
      )}
      aria-label="Report filters"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Live report options
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Changes re-run Compose SDK queries against Sisense — not a static
            export.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isLoading && (
            <span className="text-xs font-medium text-sky-600 animate-pulse">
              Updating…
            </span>
          )}
          <button
            type="button"
            disabled={isLoading || isDefault}
            onClick={() => onChange(DEFAULT_ECOMMERCE_REPORT_OPTIONS)}
            className={cn(
              "border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700",
              "hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40",
            )}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SelectField<ReportPeriod>
          id="report-period"
          label="Period"
          value={options.period}
          disabled={isLoading}
          onChange={(period) => patch({ period })}
          options={(
            Object.entries(PERIOD_LABELS) as [ReportPeriod, string][]
          ).map(([value, label]) => ({ value, label }))}
        />

        <SelectField<ProductCondition>
          id="report-condition"
          label="Condition"
          value={options.condition}
          disabled={isLoading}
          onChange={(condition) => patch({ condition })}
          options={[
            { value: "all", label: "All conditions" },
            { value: "New", label: "New" },
            { value: "Used", label: "Used" },
            { value: "Refurbished", label: "Refurbished" },
          ]}
        />

        <SelectField<CommerceGender>
          id="report-gender"
          label="Gender"
          value={options.gender}
          disabled={isLoading}
          onChange={(gender) => patch({ gender })}
          options={[
            { value: "all", label: "All" },
            { value: "Male", label: "Male" },
            { value: "Female", label: "Female" },
          ]}
        />

        <SelectField<string>
          id="report-top-count"
          label="Top performers"
          value={String(options.topPerformersCount)}
          disabled={isLoading}
          onChange={(value) =>
            patch({
              topPerformersCount: Number(value) as TopPerformersCount,
            })
          }
          options={[
            { value: "3", label: "Top 3" },
            { value: "5", label: "Top 5" },
            { value: "10", label: "Top 10" },
          ]}
        />
      </div>

      <ActiveFiltersSummary options={options} />
    </section>
  );
}

function ActiveFiltersSummary({
  options,
}: {
  options: EcommerceReportOptions;
}) {
  const chips: string[] = [PERIOD_LABELS[options.period]];

  if (options.condition !== "all") chips.push(options.condition);
  if (options.gender !== "all") chips.push(options.gender);
  chips.push(`Top ${options.topPerformersCount} by quantity`);

  return (
    <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
      <span className="font-medium text-slate-600">Active:</span>
      {chips.map((chip) => (
        <span
          key={chip}
          className="bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700"
        >
          {chip}
        </span>
      ))}
    </p>
  );
}
