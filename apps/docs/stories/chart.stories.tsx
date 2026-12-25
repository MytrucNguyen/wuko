import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ChartExample } from "@/app/docs/components/chart/chart-example";
import { ChartContainer } from "@/registry/default/ui/chart";

const meta = {
  title: "Components/Chart",
  component: ChartContainer,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { config: {}, title: "" } as never,
} satisfies Meta<typeof ChartContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <ChartExample />,
};
