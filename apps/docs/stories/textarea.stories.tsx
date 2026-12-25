import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Textarea } from "@/registry/default/ui/textarea";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Textarea
      className="max-w-sm"
      label="Bio"
      placeholder="A sentence or two about you"
      hint="Shown on your public profile."
    />
  ),
};

export const Error: Story = {
  render: () => (
    <Textarea
      className="max-w-sm"
      label="Bio"
      defaultValue="Hi"
      error="Write at least 20 characters."
    />
  ),
};
