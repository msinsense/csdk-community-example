import type React from "react"
import { cn } from "../utils/tailwind.helper"
import { HighContrastButton } from "./HighContrastButton"

const SisenseLogo = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="23"
    fill="none"
    viewBox="0 0 48 46"
    aria-hidden
  >
    <path
      fill="#94F5F0"
      d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"
    />
  </svg>
)

const GearIcon = () => (
  <svg className="size-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
    <path
      fillRule="evenodd"
      d="M7.84 1.804A1 1 0 0 1 8.82 1h2.36a1 1 0 0 1 .98.804l.331 1.652a6.993 6.993 0 0 1 1.929 1.115l1.598-.54a1 1 0 0 1 1.186.447l1.18 2.044a1 1 0 0 1-.205 1.251l-1.267 1.113a7.047 7.047 0 0 1 0 2.228l1.267 1.113a1 1 0 0 1 .206 1.25l-1.18 2.045a1 1 0 0 1-1.187.447l-1.598-.54a6.993 6.993 0 0 1-1.929 1.115l-.33 1.652a1 1 0 0 1-.98.804H8.82a1 1 0 0 1-.98-.804l-.331-1.652a6.993 6.993 0 0 1-1.929-1.115l-1.598.54a1 1 0 0 1-1.186-.447l-1.18-2.044a1 1 0 0 1 .205-1.251l1.267-1.114a7.05 7.05 0 0 1 0-2.227L1.821 7.773a1 1 0 0 1-.206-1.25l1.18-2.045a1 1 0 0 1 1.187-.447l1.598.54A6.992 6.992 0 0 1 7.51 3.456l.33-1.652ZM10 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
      clipRule="evenodd"
    />
  </svg>
)

export interface ReportHeaderProps {
  title: string
  totalCountries?: number
  description?: string
  periodLabel?: string
  periodValue?: string
  onPeriodClick?: () => void
  onConfig?: () => void
  highContrastEnabled?: boolean
  className?: string
}

export const ReportHeader: React.FC<ReportHeaderProps> = ({
  title,
  totalCountries,
  description,
  periodLabel = "PERIOD",
  periodValue = "Year-to-date",
  onPeriodClick,
  onConfig,
  highContrastEnabled = false,
  className,
}) => {
  return (
    <header
      className={cn(
        highContrastEnabled ? "bg-black text-white" : "bg-[#131F29] text-white",
        className,
      )}
    >
      {/* Top bar — brand identity + config */}
      <div
        className={cn(
          "flex items-center justify-between border-b px-6 py-3",
          highContrastEnabled ? "border-white/40" : "border-white/10",
        )}
      >
        <div className="flex items-center gap-2.5">
          <SisenseLogo />
          <span className="font-poppins text-sm font-semibold tracking-tight">Sisense</span>
          <span
            className={cn(
              "px-2 py-0.5 text-[10px] font-medium",
              highContrastEnabled
                ? "border border-white text-white"
                : "bg-[#1DE4EB]/15 text-[#94F5F0]",
            )}
          >
            Compose SDK Demo
          </span>
        </div>

        <div className="flex items-center gap-2">
          <HighContrastButton />

          {onConfig && (
            <button
              type="button"
              onClick={onConfig}
              className={cn(
                "flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors",
                highContrastEnabled
                  ? "border-white text-white hover:bg-white hover:text-black"
                  : "border-[#1DE4EB]/30 bg-[#1DE4EB]/10 text-[#94F5F0] hover:bg-[#1DE4EB]/20 hover:text-white",
              )}
            >
              <GearIcon />
              Config
            </button>
          )}
        </div>
      </div>

      {/* Main header — title + period */}
      <div className="flex flex-col gap-6 px-6 py-7 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <h1 className="font-poppins text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h1>
          {totalCountries !== undefined && (
            <p
              className={cn("mt-2 text-sm", highContrastEnabled ? "text-white" : "text-slate-300")}
            >
              Total Countries: {totalCountries}
            </p>
          )}
          {description && (
            <p
              className={cn(
                "mt-1 text-sm italic",
                highContrastEnabled ? "text-white" : "text-[#94F5F0]/70",
              )}
            >
              {description}
            </p>
          )}
        </div>

        <div
          role={onPeriodClick ? "button" : undefined}
          tabIndex={onPeriodClick ? 0 : undefined}
          onClick={onPeriodClick}
          onKeyDown={
            onPeriodClick
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") onPeriodClick()
                }
              : undefined
          }
          className={cn(
            "shrink-0 border px-5 py-3 text-left transition-colors",
            highContrastEnabled ? "border-white bg-black" : "border-[#1DE4EB]/20 bg-[#1DE4EB]/5",
            onPeriodClick &&
              (highContrastEnabled
                ? "cursor-pointer hover:bg-white/10"
                : "cursor-pointer hover:bg-[#1DE4EB]/10"),
          )}
        >
          <p
            className={cn(
              "text-[10px] font-semibold tracking-widest",
              highContrastEnabled ? "text-white" : "text-[#94F5F0]",
            )}
          >
            {periodLabel}
          </p>
          <p className="mt-0.5 flex items-center gap-2 text-base font-semibold text-white">
            {periodValue}
            {onPeriodClick && (
              <svg
                className={cn("size-4", highContrastEnabled ? "text-white" : "text-[#94F5F0]")}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </p>
        </div>
      </div>

      {/* Aquabyte accent rule */}
      <div className={cn("h-0.5", highContrastEnabled ? "bg-white" : "bg-[#1DE4EB]")} />
    </header>
  )
}
