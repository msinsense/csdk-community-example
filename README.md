# CSDK Custom Widgets

A community demo app showing how to build custom analytics components with the [Sisense Compose SDK](https://sisense.dev/guides/sdk/). It renders an interactive e-commerce analytics dashboard backed by a live Sisense instance.

> **Community project.** Not an official Sisense product and not supported by Sisense. Issues and contributions go through this repo, not Sisense Support.

---

## What it does

The app has two tabs:

- **ECommerce Report** — a fully custom analytics dashboard built with Compose SDK components: KPI indicator cards, on-track country summaries, top performers list, and a paginated data table. All data comes from the *Sample ECommerce* ElasticCube via `useExecuteQuery`.
- **Custom Widget** — demonstrates replacing a native Sisense dashboard widget (a Histogram) with a custom Compose SDK component (Top Performers). Requires a Dashboard ID to enable.

The app boots with a **Connect screen** where users enter their Sisense URL and API token at runtime — no build-time `.env` required.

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
│   ├── ConnectScreen.tsx       # Runtime login — collects URL, token, dashboard ID
│   └── Dashboard.tsx           # Tab shell (ECommerce Report + Custom Widget)
├── components/                 # Reusable UI components
│   ├── IndicatorCard.tsx        # KPI card — the core custom widget pattern
│   ├── IndicatorSection.tsx
│   ├── TopPerformersSection.tsx
│   ├── CountryCommerceTableSection.tsx
│   ├── ecommerce-report/        # Column definitions + row types for the data table
│   └── tabs/
│       ├── ReportTab.tsx
│       └── CustomWidgetTab.tsx
├── hooks/
│   ├── useSisenseConnection.tsx # Connection state (URL, token, dashboard ID)
│   └── useEcommerceReportData.ts # All CSDK query orchestration
├── queries/
│   ├── ecommerce-report-queries.ts   # Query builders
│   └── report-filter-builders.ts    # Date-range & filter helpers
├── data-models/
│   └── sample-ecommerce.ts     # CSDK dimension/attribute definitions
├── types/
│   └── ecommerce-report-options.ts
└── utils/
    ├── query-result.ts         # Helpers for parsing QueryResultData
    └── tailwind.helper.ts      # cn() = clsx + tailwind-merge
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

## Adding a new indicator card

Render `<IndicatorCard>` inside an `<IndicatorSection>`. Pass `variant` (`emerald | amber | red | sky | slate`) for the color theme. The card handles loading and error states automatically.
