import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";

import { ChartExample } from "./chart-example";

export const metadata = {
  title: "Chart | Wuko",
};

const USAGE_SAMPLE = `"use client";

import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis } from "recharts";

import {
  type ChartConfig,
  ChartContainer,
  ChartLegendContent,
  ChartTooltipContent,
  chartColors,
} from "@/components/ui/chart";

const data = [
  { month: "Jan", installs: 186, upgrades: 80 },
  { month: "Feb", installs: 305, upgrades: 120 },
];

const config = {
  installs: { label: "Installs", color: chartColors.accent },
  upgrades: { label: "Upgrades", color: chartColors.warning },
} satisfies ChartConfig;

export function Example() {
  return (
    <ChartContainer
      config={config}
      title="Installs and upgrades per month"
      className="h-64"
    >
      <BarChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <Tooltip content={<ChartTooltipContent />} />
        <Legend content={<ChartLegendContent />} />
        <Bar dataKey="installs" fill="var(--color-installs)" radius={4} />
        <Bar dataKey="upgrades" fill="var(--color-upgrades)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}`;

const PROPS_ROWS = [
  {
    name: "config",
    type: "ChartConfig",
    default: "—",
    description: (
      <>
        Required. One entry per series with a <code>label</code> and a{" "}
        <code>color</code>. Each key becomes a <code>{"--color-<key>"}</code>{" "}
        CSS variable.
      </>
    ),
  },
  {
    name: "title",
    type: "string",
    default: "—",
    description: (
      <>
        Required. One line saying what the chart shows; it is the chart&apos;s
        accessible name.
      </>
    ),
  },
  {
    name: "className",
    type: "string",
    default: "—",
    description: (
      <>
        Give it a height (<code>h-64</code>) or an aspect ratio.
      </>
    ),
  },
  {
    name: "ChartTooltipContent valueFormatter",
    type: "(value) => ReactNode",
    default: "—",
    description: (
      <>
        Format values, for example to add a unit.
      </>
    ),
  },
];

function ExampleSurface({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-center rounded-lg border border-wuko-border bg-wuko-card/40 p-12">
      {children}
    </div>
  );
}

export default function ChartPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Chart
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Themed charts. Recharts draws the bars, lines and areas;{" "}
          <code>ChartContainer</code> sizes the chart, feeds it Wuko&apos;s
          colors, and gives it an accessible name, with a matching tooltip and
          legend.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="chart" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <ChartExample />
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        <code>ChartContainer</code> also forwards native <code>div</code>{" "}
        attributes. The chart itself is any Recharts chart.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          The container is announced as an image with your <code>title</code>.
          A chart is never the only way to get the numbers: put the key
          figures in nearby text or a table.
        </li>
        <li>
          Do not rely on color alone to tell series apart; the legend and
          tooltip name each one.
        </li>
        <li>
          Use <code>chartColors</code> so series keep enough contrast in both
          themes.
        </li>
      </ul>

      <Pager
        prev={{ title: "Carousel", path: "/docs/components/carousel" }}
        next={{ title: "Checkbox", path: "/docs/components/checkbox" }}
      />
    </>
  );
}
