import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/registry/default/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/default/ui/popover";

const meta = {
  title: "Components/Popover",
  component: Popover,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Share</Button>
      </PopoverTrigger>
      <PopoverContent align="start">
        <div className="mb-1 text-sm font-semibold text-wuko-heading">
          Share this page
        </div>
        <p>Anyone with the link can view it.</p>
      </PopoverContent>
    </Popover>
  ),
};
