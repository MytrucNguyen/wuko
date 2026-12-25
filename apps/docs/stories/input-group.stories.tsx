import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/default/ui/input-group";

const meta = {
  title: "Components/InputGroup",
  component: InputGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof InputGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <InputGroup className="max-w-xs">
      <InputGroupAddon id="site-prefix">https://</InputGroupAddon>
      <InputGroupInput
        aria-label="Site address"
        aria-describedby="site-prefix"
        placeholder="example.com"
      />
    </InputGroup>
  ),
};
