import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Calendar } from "@/registry/default/ui/calendar";

const meta = {
  title: "Components/Calendar",
  component: Calendar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Calendar mode="single" className="rounded-lg border border-wuko-border" />
  ),
};
