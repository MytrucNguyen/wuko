import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Kbd } from "@/registry/default/ui/kbd";

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="flex items-center gap-1.5 text-sm text-wuko-text">
      Press <Kbd>Ctrl</Kbd>
      <span aria-hidden="true">+</span>
      <Kbd>K</Kbd> to search
    </div>
  ),
};
