import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Progress } from "@/registry/default/ui/progress";

const meta = {
  title: "Components/Progress",
  component: Progress,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-sm space-y-4">
      <Progress value={64} aria-label="Upload progress" />
      <Progress size="sm" value={30} aria-label="Storage used" />
      <Progress aria-label="Loading" />
    </div>
  ),
};
