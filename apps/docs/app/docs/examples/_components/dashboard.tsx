"use client";

import { FolderKanban, Home, Settings, Users } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis } from "recharts";

import { Badge } from "@/registry/default/ui/badge";
import { Button } from "@/registry/default/ui/button";
import { Card } from "@/registry/default/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltipContent,
  chartColors,
} from "@/registry/default/ui/chart";
import {
  DataTable,
  type DataTableColumnDef,
} from "@/registry/default/ui/data-table";
import { PageHeader } from "@/registry/default/ui/page-header";
import {
  Sidebar,
  SidebarLink,
  SidebarSection,
} from "@/registry/default/ui/sidebar";

type Project = { name: string; owner: string; status: "Active" | "Paused" };

const projects: Project[] = [
  { name: "Billing redesign", owner: "Sam Rivera", status: "Active" },
  { name: "Mobile onboarding", owner: "Ana Kim", status: "Active" },
  { name: "Search relevance", owner: "Lee Okafor", status: "Paused" },
  { name: "Audit log export", owner: "Mia Patel", status: "Active" },
];

const columns: DataTableColumnDef<Project>[] = [
  { accessorKey: "name", header: "Project" },
  { accessorKey: "owner", header: "Owner" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={row.original.status === "Active" ? "success" : "default"}>
        {row.original.status}
      </Badge>
    ),
  },
];

const activity = [
  { week: "W1", deploys: 12 },
  { week: "W2", deploys: 18 },
  { week: "W3", deploys: 15 },
  { week: "W4", deploys: 24 },
  { week: "W5", deploys: 21 },
  { week: "W6", deploys: 30 },
];

const chartConfig = {
  deploys: { label: "Deploys", color: chartColors.accent },
} satisfies ChartConfig;

const stats = [
  { label: "Active projects", value: "12" },
  { label: "Deploys this week", value: "30" },
  { label: "Open issues", value: "7" },
];

export function DashboardExample() {
  return (
    <div className="flex min-h-[36rem] bg-wuko-bg">
      {/* On small screens the sidebar is hidden; a real app would put the
          same sections in a Sheet opened from a menu button. */}
      <Sidebar className="hidden w-52 md:flex">
        <SidebarSection title="Workspace">
          <SidebarLink href="#" icon={<Home />} active>
            Overview
          </SidebarLink>
          <SidebarLink href="#" icon={<FolderKanban />}>
            Projects
          </SidebarLink>
          <SidebarLink href="#" icon={<Users />}>
            Members
          </SidebarLink>
        </SidebarSection>
        <SidebarSection title="Account">
          <SidebarLink href="#" icon={<Settings />}>
            Settings
          </SidebarLink>
        </SidebarSection>
      </Sidebar>

      <div className="min-w-0 flex-1 space-y-6 p-5">
        <PageHeader
          as="h2"
          title="Overview"
          description="What the team shipped in the last six weeks."
          actions={<Button size="sm">New project</Button>}
        />

        <dl className="grid gap-3 sm:grid-cols-3">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-4">
              <dt className="text-[12px] text-wuko-text-muted">{stat.label}</dt>
              <dd className="mt-1 text-2xl font-bold text-wuko-heading">
                {stat.value}
              </dd>
            </Card>
          ))}
        </dl>

        <Card className="p-4">
          <h3 className="mb-3 text-sm font-semibold text-wuko-heading">
            Deploys per week
          </h3>
          <ChartContainer
            config={chartConfig}
            title="Deploys per week rose from 12 in week 1 to 30 in week 6"
            className="h-44"
          >
            <AreaChart data={activity}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="week" tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltipContent />} />
              <Area
                dataKey="deploys"
                type="monotone"
                stroke="var(--color-deploys)"
                fill="var(--color-deploys)"
                fillOpacity={0.2}
              />
            </AreaChart>
          </ChartContainer>
        </Card>

        <DataTable columns={columns} data={projects} pageSize={5} />
      </div>
    </div>
  );
}
