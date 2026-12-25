import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { CodeBlock } from "@/registry/default/ui/code-block";

const meta = {
  title: "Components/CodeBlock",
  component: CodeBlock,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { code: "" },
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <CodeBlock label="terminal" code="npx shadcn@latest add @wuko/button" />
  ),
};
