import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Inbox } from "lucide-react";

import { Button } from "@/registry/default/ui/button";
import { EmptyState } from "@/registry/default/ui/empty-state";

const meta = {
  title: "Components/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { title: "" },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <EmptyState
      className="max-w-md"
      icon={<Inbox />}
      title="No projects yet"
      description="Projects you create will show up here."
    >
      <Button size="sm">New project</Button>
    </EmptyState>
  ),
};
