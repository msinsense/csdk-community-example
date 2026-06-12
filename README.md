# CSDK Custom Widgets

A community demo app showing how to build custom analytics components with the [Sisense Compose SDK](https://sisense.dev/guides/sdk/). It renders an interactive e-commerce analytics dashboard backed by a live Sisense instance.

> **Community project.** Not an official Sisense product and not supported by Sisense. Issues and contributions go through this repo, not Sisense Support.

---

## What it does

The app boots with a **Connect screen** where users enter their Sisense URL and API token at runtime — no build-time `.env` required.

It has two tabs:

- **ECommerce Report** — a fully custom analytics dashboard built with Compose SDK components: KPI indicator cards, on-track country summaries, a paginated data table, and a **Top Performers section built entirely with Custom Widgets**. Each of the three performer panels (Country, Brand, Category) is an independent `Widget` instance registered via `useCustomWidgets` and powered by `useExecuteCustomWidgetQuery`.

- **Custom Widget** — demonstrates replacing a native Sisense dashboard widget (a Histogram) with `DashboardTopPerformersWidget`, registered under the `"histogramwidget"` type. Requires a Dashboard ID to enable.

---

## Prerequisites

- A running Sisense instance with the **Sample ECommerce** ElasticCube live under **Admin → Data**
- A Sisense API token with at least **Viewer** access on that cube
- Node.js ≥ 20 and [pnpm](https://pnpm.io)

---

## Getting started

```bash
pnpm install
pnpm dev
```

Open the app in your browser, enter your **Sisense URL** and **API token** on the Connect screen, and hit **Connect**.

To get your API token: log in to Sisense → avatar → **Profile** → **API Token** → **Generate**.

### Optional: Custom Widget tab

To unlock the Custom Widget tab, also provide a **Dashboard ID** on the Connect screen. The dashboard must contain a Histogram widget — the tab will replace it with the Top Performers component.

Find the ID in the Sisense URL: `.../dashboards/<dashboard-id>`.

---

## Tech stack

| | |
|---|---|
| UI | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 |
| Analytics | `@sisense/sdk-ui` + `@sisense/sdk-data` v2.27 |
| Package manager | pnpm |

---

## Project structure

```
src/
├── pages/
│   ├── ConnectScreen.tsx        # Runtime login — collects URL, token, dashboard ID
│   └── Dashboard.tsx            # Tab shell (ECommerce Report + Custom Widget)
├── components/
│   ├── CustomTopPerformersWidget.tsx      # Report tab widget — named column access via topListFromQuery
│   ├── DashboardTopPerformersWidget.tsx   # Dashboard widget — positional cell access, works with any widget shape
│   ├── TopPerformersList.tsx              # Renders one ranked list panel
│   ├── TopPerformerItem.tsx               # Single ranked row with progress bar
│   ├── TopPerformersSection.tsx           # Wrapper rendering three TopPerformersList panels
│   ├── IndicatorCard.tsx              # KPI card
│   ├── IndicatorSection.tsx           # Grid of IndicatorCards
│   ├── OnTrackCountriesSection.tsx
│   ├── OnTrackSummaryCard.tsx
│   ├── CountryCommerceTableSection.tsx
│   ├── ReportControls.tsx
│   ├── SectionHeading.tsx
│   ├── ecommerce-report/              # Column definitions + row types for the data table
│   └── tabs/
│       ├── ReportTab.tsx              # ECommerce Report tab
│       └── CustomWidgetTab.tsx        # Custom Widget tab (DashboardById)
├── hooks/
│   ├── useSisenseConnection.tsx       # Connection state (URL, token, dashboard ID)
│   └── useEcommerceReportData.ts      # CSDK query orchestration for the report tab
├── queries/
│   ├── ecommerce-report-queries.ts    # Query builders
│   └── report-filter-builders.ts     # Date-range & filter helpers
├── data-models/
│   └── sample-ecommerce.ts           # CSDK dimension/attribute definitions
├── types/
│   └── ecommerce-report-options.ts
└── utils/
    ├── query-result.ts               # Helpers for parsing QueryResultData
    └── tailwind.helper.ts            # cn() = clsx + tailwind-merge
```

---

## Custom Widget pattern

This project uses two separate custom widget components, each suited to how it receives data.

---

### `CustomTopPerformersWidget` — ECommerce Report tab

Used inside `ReportTab`. We control the `dataOptions`, so we can use **named column access**.

Each ranked list (Country, Brand, Category) is a separate `Widget` instance. Dimensions, measures, and the `topRanking` filter are explicitly passed as props:

```tsx
// ReportTab.tsx — register once
const { registerCustomWidget } = useCustomWidgets()
registerCustomWidget("topperformers", CustomTopPerformersWidget)

// One Widget per dimension
<Widget
  widgetType="custom"
  customWidgetType="topperformers"
  dataSource={DM.DataSource}
  filters={[
    ...buildReportFilters(reportOptions),
    filterFactory.topRanking(dim, qty, reportOptions.topPerformersCount),
  ]}
  dataOptions={{
    dimensions: [{ column: dim }],
    value: [
      { column: measureFactory.sum(DM.Commerce.Quantity, "Quantity"), name: "Quantity" },
      { column: measureFactory.sum(DM.Commerce.Revenue, "Revenue"), name: "Revenue" },
    ],
  }}
  styleOptions={{ topCount: reportOptions.topPerformersCount }}
/>
```

The component reads dimension name and top count from props, then looks up columns by name:

```tsx
export const CustomTopPerformersWidget: CustomWidgetComponent = (props) => {
  const { data, isLoading, isError } = useExecuteCustomWidgetQuery(props)

  const dimName = (props.dataOptions["dimensions"]?.[0]?.column as Attribute)?.name ?? ""
  const topCount = (props.styleOptions?.topCount as number) ?? 5
  const list = topListFromQuery(data, dimName, dimName) // named column lookup

  return (
    <LoadingOverlay isVisible={isLoading || !data}>
      <TopPerformersList title={dimName} items={list.items.slice(0, topCount)} />
    </LoadingOverlay>
  )
}
```

---

### `DashboardTopPerformersWidget` — Custom Widget tab

Used inside `CustomWidgetTab` to replace a Histogram widget in a live Sisense dashboard loaded via `DashboardById`. The dashboard supplies its own `dataOptions` shape, so we cannot rely on known column names — instead we use **positional cell access**, mirroring the pattern from the Compose SDK heatmap example:

```tsx
// CustomWidgetTab.tsx
registerCustomWidget("histogramwidget", DashboardTopPerformersWidget)
```

```tsx
export const DashboardTopPerformersWidget: CustomWidgetComponent = (props) => {
  const { data, isLoading, isError } = useExecuteCustomWidgetQuery(props)

  const dimName = data?.columns[0]?.name ?? ""

  const items = data?.rows.map((row, index) => {
    const name = row[0]?.text ?? String(row[0]?.data ?? "—")
    const qty  = Number(row[1]?.data) || 0   // first measure
    const rev  = Number(row[2]?.data) || 0   // second measure (if present)
    // ...
  })

  return (
    <LoadingOverlay isVisible={isLoading || !data}>
      <TopPerformersList title={dimName} items={items} />
    </LoadingOverlay>
  )
}
```

---

## Available scripts

```bash
pnpm dev       # Start Vite dev server
pnpm build     # Type-check + production build
pnpm preview   # Serve the production build locally
pnpm lint      # Run ESLint
```

---

## Adding a new CSDK query

1. Define the measure/attribute in `src/data-models/sample-ecommerce.ts`
2. Write a query builder in `src/queries/ecommerce-report-queries.ts`
3. Execute it in `useEcommerceReportData` via `useExecuteQuery()`
4. Parse the result with helpers from `src/utils/query-result.ts`

## Adding a new Custom Widget

1. Create a component typed as `CustomWidgetComponent` in `src/components/`
2. Call `useExecuteCustomWidgetQuery(props)` to run the data query
3. Read any extra config from `props.dataOptions` or `props.styleOptions`
4. Register it with `registerCustomWidget("your-type", YourWidget)` before rendering
5. Mount it with `<Widget widgetType="custom" customWidgetType="your-type" ... />`
