import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { RadioCards, RadioCardsItem } from "@/registry/default/ui/radio-cards";

const meta = {
  title: "Components/RadioCards",
  component: RadioCards,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof RadioCards>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <RadioCards
      defaultValue="team"
      aria-label="Plan"
      className="w-full max-w-md"
    >
      <RadioCardsItem value="solo">
        <span className="font-medium text-wuko-heading">Solo</span>
        <span>One seat, free.</span>
      </RadioCardsItem>
      <RadioCardsItem value="team">
        <span className="font-medium text-wuko-heading">Team</span>
        <span>Up to ten seats.</span>
      </RadioCardsItem>
    </RadioCards>
  ),
};
