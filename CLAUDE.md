# CSDK Custom Widgets — Claude Guide

## What This Project Is

A **community demo app** (not officially supported by Sisense) that shows how to build custom analytics components using the [Sisense Compose SDK (CSDK)](https://sisense.dev/guides/sdk/). It renders an interactive e-commerce analytics dashboard backed by a live Sisense instance.

> **Community App Disclaimer:** This project is community-maintained. It is not an official Sisense product and carries no support SLA from Sisense. Contributions and issues should go through this repo, not Sisense Support.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| UI Framework | React 19 + TypeScript |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS 4 (via `@tailwindcss/vite`) |
| Analytics SDK | `@sisense/sdk-ui` + `@sisense/sdk-data` v2.27 |
| Package Manager | pnpm |

---

## Project Vision & Roadmap

**Current state:** The app reads Sisense URL and API token from `.env` variables at build time.

**Target state:** A publicly hosted app with a pseudo login screen (no real auth) where a user:
1. Enters their **Sisense instance URL**
2. Enters an **API token** (with inline instructions on how to obtain each)
3. Hits **Connect** — the app bootstraps `SisenseContextProvider` at runtime with those values

The login screen must follow **Sisense branding** (colors, logo usage, typography) and clearly display the community/unofficial disclaimer.

---

## Data Model Requirement

The app expects the **SampleEcommerce** ElasticCube that ships with every Sisense installation. The data model is defined in [src/data-models/sample-ecommerce.ts](src/data-models/sample-ecommerce.ts).

### How to verify the ElasticCube exists
1. Go to **Sisense Admin → Data** (or **Analytics → Data**)
2. Confirm a cube named **"Sample ECommerce"** is listed and has a green (live) status
3. If it is missing, import it from the Sisense sample data package or restore it from a backup

### Data model dimensions used
- `DataSource` — `"Sample ECommerce"` (name must match exactly)
- `Brand`, `Category`, `Commerce`, `Country` dimensions
- `Commerce.Date` for time-period filtering

---

## Local Setup

### 1. Copy the env template

```bash
cp .env.example .env
```

### 2. Fill in the two required variables

```env
# Your Sisense instance — include protocol, no trailing slash
VITE_APP_SISENSE_URL=https://your-instance.sisense.com

# API token — a JWT from Sisense
VITE_APP_SISENSE_API_TOKEN=<your_token>
```

### How to get your Sisense URL
- It is the base URL you use to log in to Sisense (e.g., `https://analytics.acme.com`)

### How to get your API token
1. Log in to Sisense
2. Click your avatar → **Profile**
3. Scroll to **API Token** → click **Generate** (or copy an existing token)
4. Paste the full JWT value into `VITE_APP_SISENSE_API_TOKEN`

> Tokens are user-scoped. The user must have at least **Viewer** access to the SampleEcommerce cube.

### 3. Install dependencies and start the dev server

```bash
pnpm install
pnpm dev
```

---

## Source Layout

```
src/
├── components/          # All UI components (reusable, Tailwind-styled)
│   ├── ecommerce-report/   # Column definitions + types for the data table
│   ├── IndicatorCard.tsx   # KPI card (the core custom widget pattern)
│   └── ...
├── data-models/
│   └── sample-ecommerce.ts  # CSDK dimension/attribute definitions
├── hooks/
│   └── useEcommerceReportData.ts  # All CSDK query orchestration
├── queries/
│   ├── ecommerce-report-queries.ts  # Query builders
│   └── report-filter-builders.ts   # Date-range & condition filter helpers
├── types/
│   └── ecommerce-report-options.ts  # Filter/options types
└── utils/
    ├── query-result.ts    # Helpers for parsing CSDK QueryResultData
    └── tailwind.helper.ts # cn() = clsx + tailwind-merge
```

---

## Key Patterns

### Adding a new CSDK query
1. Define the measure/attribute in `src/data-models/sample-ecommerce.ts`
2. Write a query builder in `src/queries/ecommerce-report-queries.ts`
3. Execute it in `useEcommerceReportData` via `useExecuteQuery()`
4. Parse the result with helpers from `src/utils/query-result.ts`

### Adding a new indicator card
Render `<IndicatorCard>` inside an `<IndicatorSection>`. Pass `variant` (`emerald | amber | red | sky | slate`) for the color theme. The card handles loading and error states automatically.

### Styling conventions
- Use `cn()` from `src/utils/tailwind.helper.ts` for conditional class merging
- Follow Tailwind utility-first — no separate CSS files for components
- Sisense brand colors: primary blue `#2563EB`, neutral grays, white backgrounds
- Keep components responsive: `sm:`, `lg:`, `xl:` breakpoints

---

## Available Scripts

```bash
pnpm dev       # Start Vite dev server
pnpm build     # tsc type-check + Vite production build
pnpm preview   # Serve the production build locally
pnpm lint      # Run ESLint
```

---

## Sisense Branding Guidelines (for UI work)

Source: https://www.sisense.com/resources/brand-portal/

| Name | Hex | Role |
|------|-----|------|
| Fusion Black | `#131F29` | Page backgrounds, card headers |
| Cloud White | `#FFFFFF` | Card surfaces, body text backgrounds |
| Seabyte | `#94F5F0` | Accent text on dark, hover states |
| Aquabyte | `#1DE4EB` | Primary CTA buttons, focus rings, rules |
| Lime Zest | `#D7F77D` | Highlight accents (use sparingly) |
| Pivot Poppy | `#FD5959` | Error/destructive states |
| Composite SD Gray | `#F2F4F4` | Subtle backgrounds |

- Fonts: **Poppins** (brand identity), **DM Sans** (body / headlines)
- Use the official Sisense logo — do not recolor, distort, or place on busy backgrounds
- Always show the community disclaimer near the footer or on the connect screen

---

## Community & Support

This is a community project. For issues or contributions, open an issue or PR in this repository. Do not contact Sisense Support for help with this app.
