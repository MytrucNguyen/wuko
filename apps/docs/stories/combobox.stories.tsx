import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ComboboxExample } from "@/app/docs/components/combobox/combobox-example";
import { Combobox } from "@/registry/default/ui/combobox";

const meta = {
  title: "Components/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { options: [] },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <ComboboxExample />,
};
