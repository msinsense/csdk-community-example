import { cn } from "../utils/tailwind.helper"
import { useHighContrast } from "../hooks/useHighContrast"
import {
  DEFAULT_ECOMMERCE_REPORT_OPTIONS,
  PERIOD_LABELS,
  type CommerceGender,
  type EcommerceReportOptions,
  type ProductCondition,
  type ReportPeriod,
  type TopPerformersCount,
} from "../types/ecommerce-report-options"

export interface ReportControlsProps {
  options: EcommerceReportOptions
  onChange: (options: EcommerceReportOptions) => void
  isLoading?: boolean
  className?: string
}

function SelectField<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
  disabled,
}: {
  id: string
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  disabled?: boolean
}) {
  const { enabled: highContrast } = useHighContrast()

  return (
    <label htmlFor={id} className="flex flex-col gap-1">
      <span
        className={cn(
          "text-[10px] font-semibold uppercase tracking-widest",
          highContrast ? "text-black" : "text-slate-500",
        )}
      >
        {label}
      </span>
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value as T)}
        className={cn(
          "border px-3 py-2 text-sm shadow-sm",
          "focus:outline-none focus:ring-2",
          highContrast
            ? "border-black bg-white text-black focus:border-black focus:ring-black/30"
            : "border-slate-300 bg-white text-slate-900 focus:border-sky-500 focus:ring-sky-500/30",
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
  )
}

export function ReportControls({
  options,
  onChange,
  isLoading = false,
  className,
}: ReportControlsProps) {
  const { enabled: highContrast } = useHighContrast()
  const patch = (partial: Partial<EcommerceReportOptions>) => onChange({ ...options, ...partial })

  const isDefault =
    options.period === DEFAULT_ECOMMERCE_REPORT_OPTIONS.period &&
    options.condition === DEFAULT_ECOMMERCE_REPORT_OPTIONS.condition &&
    options.gender === DEFAULT_ECOMMERCE_REPORT_OPTIONS.gender &&
    options.topPerformersCount === DEFAULT_ECOMMERCE_REPORT_OPTIONS.topPerformersCount

  return (
    <section
      className={cn(
        "border bg-white p-4 shadow-sm sm:p-5",
        highContrast ? "border-black" : "border-slate-200",
        className,
      )}
      aria-label="Report filters"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Live report options</h2>
          <p className={cn("mt-1 text-sm", highContrast ? "text-black" : "text-slate-600")}>
            Changes re-run Compose SDK queries against Sisense — not a static export.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isLoading && (
            <span
              className={cn(
                "animate-pulse text-xs font-medium",
                highContrast ? "text-black" : "text-sky-600",
              )}
            >
              Updating…
            </span>
          )}
          <button
            type="button"
            disabled={isLoading || isDefault}
            onClick={() => onChange(DEFAULT_ECOMMERCE_REPORT_OPTIONS)}
            className={cn(
              "border px-3 py-2 text-sm font-medium",
              "disabled:cursor-not-allowed disabled:opacity-40",
              highContrast
                ? "border-black text-black hover:bg-black hover:text-white"
                : "border-slate-300 text-slate-700 hover:bg-slate-50",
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
          options={(Object.entries(PERIOD_LABELS) as [ReportPeriod, string][]).map(
            ([value, label]) => ({ value, label }),
          )}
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
  )
}

function ActiveFiltersSummary({ options }: { options: EcommerceReportOptions }) {
  const { enabled: highContrast } = useHighContrast()
  const chips: string[] = [PERIOD_LABELS[options.period]]

  if (options.condition !== "all") chips.push(options.condition)
  if (options.gender !== "all") chips.push(options.gender)
  chips.push(`Top ${options.topPerformersCount} by quantity`)

  return (
    <p
      className={cn(
        "mt-3 flex flex-wrap items-center gap-2 text-xs",
        highContrast ? "text-black" : "text-slate-500",
      )}
    >
      <span className={cn("font-medium", highContrast ? "text-black" : "text-slate-600")}>
        Active:
      </span>
      {chips.map((chip) => (
        <span
          key={chip}
          className={cn(
            "px-2.5 py-0.5 font-medium",
            highContrast
              ? "border border-black bg-white text-black"
              : "bg-slate-100 text-slate-700",
          )}
        >
          {chip}
        </span>
      ))}
    </p>
  )
}
