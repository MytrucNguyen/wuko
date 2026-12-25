import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/registry/default/ui/button";
import { PageHeader } from "@/registry/default/ui/page-header";

const meta = {
  title: "Components/PageHeader",
  component: PageHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { title: "" },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <PageHeader
      className="w-full"
      as="h2"
      title="Projects"
      description="Everything your team is working on."
      actions={<Button size="sm">New project</Button>}
    />
  ),
};
