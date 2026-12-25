import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { NativeSelect } from "@/registry/default/ui/native-select";

const meta = {
  title: "Components/NativeSelect",
  component: NativeSelect,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof NativeSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <NativeSelect
      aria-label="Country"
      defaultValue="us"
      className="max-w-xs"
    >
      <option value="us">United States</option>
      <option value="ca">Canada</option>
      <option value="mx">Mexico</option>
    </NativeSelect>
  ),
};
