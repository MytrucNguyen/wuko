import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/registry/default/ui/hover-card";

const meta = {
  title: "Components/HoverCard",
  component: HoverCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof HoverCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <a
          href="/docs/components/hover-card"
          className="text-sm font-medium text-wuko-accent underline underline-offset-4"
        >
          @wuko
        </a>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="font-semibold text-wuko-heading">Wuko</div>
        <p>Accessible React components, themed with one CSS file.</p>
      </HoverCardContent>
    </HoverCard>
  ),
};
