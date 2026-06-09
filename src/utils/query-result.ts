import type { Cell, QueryResultData } from "@sisense/sdk-data";

function colIndex(data: QueryResultData, name: string): number {
  return data.columns.findIndex((c) => c.name === name);
}

export function getMeasureByColumnName(
  data: QueryResultData,
  row: Cell[],
  name: string,
): number | undefined {
  const idx = colIndex(data, name);
  if (idx === -1) return undefined;
  const val = Number(row[idx]?.data);
  return isNaN(val) ? undefined : val;
}

export function getMeasureNumberByName(
  data: QueryResultData | undefined,
  name: string,
): number | undefined {
  if (!data?.rows?.length) return undefined;
  return getMeasureByColumnName(data, data.rows[0], name);
}

export function getDimensionText(
  data: QueryResultData,
  row: Cell[],
  name: string,
): string | undefined {
  const idx = colIndex(data, name);
  if (idx === -1) return undefined;
  const cell = row[idx];
  return cell?.text ?? String(cell?.data ?? "");
}

export function getBooleanFromFlag(
  data: QueryResultData,
  row: Cell[],
  name: string,
): boolean {
  return (getMeasureByColumnName(data, row, name) ?? 0) >= 0.5;
}

export function formatInteger(value: number): string {
  if (Math.abs(value) >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (Math.abs(value) >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return Math.round(value).toLocaleString();
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}
