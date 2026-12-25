import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  CheckboxCards,
  CheckboxCardsItem,
} from "@/registry/default/ui/checkbox-cards";

const meta = {
  title: "Components/CheckboxCards",
  component: CheckboxCards,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof CheckboxCards>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <CheckboxCards aria-label="Add-ons" className="w-full max-w-md">
      <CheckboxCardsItem defaultChecked>
        <span className="font-medium text-wuko-heading">Backups</span>
        <span>Daily snapshots, kept 30 days.</span>
      </CheckboxCardsItem>
      <CheckboxCardsItem>
        <span className="font-medium text-wuko-heading">Analytics</span>
        <span>Traffic and usage reports.</span>
      </CheckboxCardsItem>
    </CheckboxCards>
  ),
};
