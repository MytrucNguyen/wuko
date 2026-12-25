"use client";

import * as React from "react";
import { ResponsiveContainer } from "recharts";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

/** One entry per data series: the label shown to people and its color. */
export type ChartConfig = Record<
  string,
  { label: React.ReactNode; color: string }
>;

/**
 * Series colors that follow the theme. Use them in a ChartConfig so charts
 * switch with data-theme like every other component.
 */
export const chartColors = {
  accent: "var(--wuko-accent)",
  success: "var(--wuko-success-fg)",
  warning: "var(--wuko-warning-fg)",
  danger: "var(--wuko-danger-fg)",
  muted: "var(--wuko-text-muted)",
} as const;

const ChartContext = React.createContext<ChartConfig | null>(null);

function useChartConfig(part: string): ChartConfig {
  const config = React.useContext(ChartContext);
  if (!config) throw new Error(`<${part}> must be rendered inside <ChartContainer>.`);
  return config;
}

export interface ChartContainerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "title"> {
  config: ChartConfig;
  /**
   * A one-line description of what the chart shows. Required: it is the
   * chart's accessible name. Put the detail in nearby text or a table.
   */
  title: string;
  /** A single Recharts chart element (BarChart, LineChart, AreaChart...). */
  children: React.ReactElement;
}

// Sizes a Recharts chart to its parent and themes it. Each key in `config`
// becomes a CSS variable, --color-<key>, so a series is colored with
// fill="var(--color-revenue)". Give the container a height (h-64) or an
// aspect ratio (aspect-video). Recharts draws the chart; this adds the
// theme, the accessible name, and the tooltip and legend below.
export const ChartContainer = React.forwardRef<
  HTMLDivElement,
  ChartContainerProps
>(({ config, title, className, style, children, ...props }, ref) => {
  const colorVars = Object.fromEntries(
    Object.entries(config).map(([key, item]) => [`--color-${key}`, item.color]),
  );
  return (
    <ChartContext.Provider value={config}>
      <div
        ref={ref}
        role="img"
        aria-label={title}
        style={{ ...colorVars, ...style } as React.CSSProperties}
        className={cn(
          "w-full text-xs text-wuko-text-muted",
          "[&_.recharts-cartesian-axis-tick_text]:fill-wuko-text-muted",
          "[&_.recharts-cartesian-grid_line]:stroke-wuko-border",
          "[&_.recharts-cartesian-axis-line]:stroke-wuko-border",
          "[&_.recharts-tooltip-cursor]:fill-wuko-border/40 [&_.recharts-tooltip-cursor]:stroke-wuko-border",
          "[&_.recharts-surface]:outline-none",
          className,
        )}
        {...props}
      >
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
});
ChartContainer.displayName = "ChartContainer";

interface ChartPayloadItem {
  dataKey?: string | number | ((entry: unknown) => unknown);
  name?: string | number;
  value?: React.ReactNode;
  color?: string;
}

export interface ChartTooltipContentProps {
  active?: boolean;
  payload?: readonly ChartPayloadItem[];
  label?: React.ReactNode;
  /** Formats each value, e.g. to add a unit or a currency. */
  valueFormatter?: (value: React.ReactNode) => React.ReactNode;
}

// Pass as <Tooltip content={<ChartTooltipContent />} />. Recharts supplies
// active, payload and label.
export function ChartTooltipContent({
  active,
  payload,
  label,
  valueFormatter,
}: ChartTooltipContentProps) {
  const config = useChartConfig("ChartTooltipContent");
  if (!active || !payload?.length) return null;
  return (
    <div className="min-w-32 rounded-md border border-wuko-border bg-wuko-card px-3 py-2 text-xs shadow-md">
      {label !== undefined && label !== null && (
        <div className="mb-1.5 font-semibold text-wuko-heading">{label}</div>
      )}
      <ul className="flex flex-col gap-1">
        {payload.map((item, index) => {
          const key = String(item.dataKey ?? item.name ?? index);
          const series = config[key];
          return (
            <li key={key} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-sm"
                style={{ background: series?.color ?? item.color }}
              />
              <span className="text-wuko-text">{series?.label ?? item.name}</span>
              <span className="ml-auto pl-3 font-mono font-medium text-wuko-heading">
                {valueFormatter ? valueFormatter(item.value) : item.value}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
ChartTooltipContent.displayName = "ChartTooltipContent";

export interface ChartLegendContentProps {
  payload?: readonly ChartPayloadItem[];
}

// Pass as <Legend content={<ChartLegendContent />} />.
export function ChartLegendContent({ payload }: ChartLegendContentProps) {
  const config = useChartConfig("ChartLegendContent");
  if (!payload?.length) return null;
  return (
    <ul className="flex flex-wrap items-center justify-center gap-4 pt-3 text-xs">
      {payload.map((item, index) => {
        const key = String(item.dataKey ?? item.value ?? index);
        const series = config[key];
        return (
          <li key={key} className="flex items-center gap-1.5 text-wuko-text">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-sm"
              style={{ background: series?.color ?? item.color }}
            />
            {series?.label ?? item.value}
          </li>
        );
      })}
    </ul>
  );
}
ChartLegendContent.displayName = "ChartLegendContent";
