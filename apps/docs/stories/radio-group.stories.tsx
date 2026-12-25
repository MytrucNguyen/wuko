import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Label } from "@/registry/default/ui/field";
import { RadioGroup, RadioGroupItem } from "@/registry/default/ui/radio-group";

const meta = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="monthly" aria-label="Billing period">
      <div className="flex items-center gap-2.5">
        <RadioGroupItem value="monthly" id="billing-monthly" />
        <Label htmlFor="billing-monthly">Monthly</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <RadioGroupItem value="yearly" id="billing-yearly" />
        <Label htmlFor="billing-yearly">Yearly</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <RadioGroupItem value="lifetime" id="billing-lifetime" disabled />
        <Label htmlFor="billing-lifetime">Lifetime</Label>
      </div>
    </RadioGroup>
  ),
};
