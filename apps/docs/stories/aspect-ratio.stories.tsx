import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { AspectRatio } from "@/registry/default/ui/aspect-ratio";

const meta = {
  title: "Components/AspectRatio",
  component: AspectRatio,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof AspectRatio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-sm">
      <AspectRatio
        ratio={16 / 9}
        className="flex items-center justify-center rounded-lg border border-wuko-border bg-wuko-border/30 text-sm text-wuko-text"
      >
        16 / 9
      </AspectRatio>
    </div>
  ),
};
