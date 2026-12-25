import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Slider } from "@/registry/default/ui/slider";

const meta = {
  title: "Components/Slider",
  component: Slider,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-xs space-y-6">
      <Slider defaultValue={[40]} thumbLabels={["Volume"]} />
      <Slider
        defaultValue={[20, 70]}
        thumbLabels={["Minimum price", "Maximum price"]}
      />
    </div>
  ),
};
