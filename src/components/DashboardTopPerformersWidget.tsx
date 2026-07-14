import {
  type CustomWidgetComponent,
  LoadingOverlay,
  useExecuteCustomWidgetQuery,
} from "@sisense/sdk-ui"
import { useMemo } from "react"
import { formatInteger } from "../utils/query-result"
import { useHighContrast } from "../hooks/useHighContrast"
import { cn } from "../utils/tailwind.helper"
import { TopPerformersList } from "./TopPerformersList"
import type { TopPerformerItemProps } from "./TopPerformerItem"

export const DashboardTopPerformersWidget: CustomWidgetComponent = (props) => {
  const { data, isLoading, isError } = useExecuteCustomWidgetQuery(props)
  const { enabled: highContrast } = useHighContrast()

  const topCount = (props.styleOptions?.topCount as number) ?? 5
  const dimName = data?.columns[0]?.name ?? ""

  const items = useMemo<TopPerformerItemProps[]>(() => {
    if (!data?.rows?.length) return []

    const total = data.rows.reduce((sum, row) => sum + (Number(row[1]?.data) || 0), 0) || 1

    return data.rows.map((row, index) => {
      const name = row[0]?.text ?? String(row[0]?.data ?? "—")
      const qty = Number(row[1]?.data) || 0
      const sharePercent = Math.round((qty / total) * 100)

      return {
        rank: index + 1,
        name,
        subtitle: "",
        value: formatInteger(qty),
        metricLabel: `${sharePercent}% of total`,
        metricPercent: sharePercent,
        metricVariant: "success" as TopPerformerItemProps["metricVariant"],
      }
    })
  }, [data])

  if (isError) {
    return (
      <div
        className={cn(
          "flex h-full items-center justify-center text-sm",
          highContrast ? "text-red-900" : "text-red-500",
        )}
      >
        Query failed
      </div>
    )
  }

  return (
    <LoadingOverlay isVisible={isLoading || !data}>
      <TopPerformersList title={dimName} items={items.slice(0, topCount)} />
    </LoadingOverlay>
  )
}
