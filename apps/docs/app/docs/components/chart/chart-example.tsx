"use client";

import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis } from "recharts";

import {
  type ChartConfig,
  ChartContainer,
  ChartLegendContent,
  ChartTooltipContent,
  chartColors,
} from "@/registry/default/ui/chart";

const data = [
  { month: "Jan", installs: 186, upgrades: 80 },
  { month: "Feb", installs: 305, upgrades: 120 },
  { month: "Mar", installs: 237, upgrades: 150 },
  { month: "Apr", installs: 273, upgrades: 190 },
];

const config = {
  installs: { label: "Installs", color: chartColors.accent },
  upgrades: { label: "Upgrades", color: chartColors.warning },
} satisfies ChartConfig;

export function ChartExample() {
  return (
    <ChartContainer
      config={config}
      title="Installs and upgrades per month, January to April"
      className="h-64 max-w-md"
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
}
