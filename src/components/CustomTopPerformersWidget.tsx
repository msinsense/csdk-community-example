import type { Attribute } from "@sisense/sdk-data"
import {
  type CustomWidgetComponent,
  LoadingOverlay,
  useExecuteCustomWidgetQuery,
} from "@sisense/sdk-ui"
import { useMemo } from "react"
import { topListFromQuery } from "../hooks/useEcommerceReportData"
import { useHighContrast } from "../hooks/useHighContrast"
import { cn } from "../utils/tailwind.helper"
import { TopPerformersList } from "./TopPerformersList"

export const CustomTopPerformersWidget: CustomWidgetComponent = (props) => {
  const { data, isLoading, isError } = useExecuteCustomWidgetQuery(props)
  const { enabled: highContrast } = useHighContrast()

  const dimColumn = props.dataOptions["dimensions"]?.[0]?.column as Attribute | undefined
  const dimName = dimColumn?.name ?? ""
  const topCount = (props.styleOptions?.topCount as number) ?? 5

  const list = useMemo(() => topListFromQuery(data, dimName, dimName), [data, dimName])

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
      <TopPerformersList title={dimName} items={list.items.slice(0, topCount)} />
    </LoadingOverlay>
  )
}
